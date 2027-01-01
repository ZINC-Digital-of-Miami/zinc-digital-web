"""Build the four article worksheets with ReportLab and Avenir Next on macOS."""
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as hx, white
from reportlab.lib.utils import simpleSplit
from pathlib import Path

for f,n in [('AV',7),('AB',0),('AD',2)]:
    pdfmetrics.registerFont(TTFont(f,'/System/Library/Fonts/Avenir Next.ttc',subfontIndex=n))
out=Path(__file__).resolve().parents[1]/'public'/'downloads'
ink=hx('#0A0A0B'); gray=hx('#505256'); teal=hx('#057676'); accent=hx('#07B2B2'); tint=hx('#EDF5F5'); line=hx('#ABBDBE')
forms={}; p=0
def rect(x,y,w,h,color):
    c.setFillColor(color);c.rect(x,792-y-h,w,h,fill=1,stroke=0)
def t(x,y,v,size=10,font='AV',color=ink,limit=534,align='left'):
    assert pdfmetrics.stringWidth(v,font,size)<=limit+.6,(p,v,pdfmetrics.stringWidth(v,font,size),limit)
    c.setFillColor(color);c.setFont(font,size)
    if align=='right':c.drawRightString(x,792-y,v)
    else:c.drawString(x,792-y,v)
def para(x,y,s,w=534,size=10.4,lead=14,font='AV',color=ink,rows=3):
    lines=simpleSplit(s,font,size,w);assert len(lines)<=rows,(p,lines)
    for i,v in enumerate(lines):t(x,y+lead*i,v,size,font,color,w)
def field(x,y,w,h,key,label,ml=False):
    k='s'+str(p)+'_'+key
    assert k not in forms and x+w<=575.001 and y+h<=727,(p,k,x,y,w,h)
    forms[k]=[p,label]
    c.acroForm.textfield(name=k,tooltip=label,x=x,y=792-y-h,width=w,height=h,fontName='Helvetica',fontSize=10,textColor=ink,fillColor=white,borderColor=line,borderWidth=.65,forceBorder=True,fieldFlags='multiline' if ml else '',maxlen=int((w-6)/5.7)*max(1,int((h-5)/12)) if ml else int((w-6)/5.7))
def start(n,topic,heading,intro):
    global p
    p=n;c.bookmarkPage('p'+str(n));c.addOutlineEntry(str(p)+'. '+heading,'p'+str(p))
    rect(0,0,612,8,teal)
    t(37,39,'ZINC   /   '+topic_name.upper(),10,'AB',teal)
    t(575,39,'STEP  %02d   /   '%p+topic.upper(),9,'AB',teal,290,'right')
    t(37,76,heading,24.3,'AB',ink,538)
    para(37,100,intro,538,10.5,14.5,rows=3)
    rect(37,743,538,.7,line)
    t(37,762,'ZINC Digital     /     '+author+'     /     '+topic_name,9,'AD',gray)
    t(575,762,str(n)+'  /  '+str(total),9,'AB',teal,70,'right')
    t(37,777,url[12:],8.5,'AV',teal)
    c.linkURL(url,(37,11,360,25),relative=0,thickness=0)
def end():c.showPage()
def sub(y,title,hint=None):
    t(37,y,title,13.8,'AB',teal,538)
    if hint:para(37,y+17,hint,538,9.8,13,rows=2)
def row(y,items,h=24,ml=False):
    x=37;gap=10;sumw=sum(a[2] for a in items)
    for k,label,wt in items:
        w=(538-gap*(len(items)-1))*wt/sumw
        t(x,y,label,9.5,'AD',ink,w)
        field(x,y+7,w,h,k,label,ml);x+=w+gap
def note(y,k,label,h=44):row(y,[(k,label,1)],h,True)
def tip(y,title,s,h=67):
    assert y+h<=733
    rect(37,y,538,h,tint);rect(37,y,3.4,h,accent);t(50,y+18,title,10.6,'AB',teal,506)
    para(50,y+35,s,510,9.9,13,rows=3 if h>69 else 2)
def grid(y,heads,widths,labels,prefix,rh=33):
    assert sum(widths)==538
    rect(37,y,538,25,teal);x=37
    for head,w in zip(heads,widths):t(x+6,y+16,head,9.1,'AB',white,w-9);x+=w
    for i,l in enumerate(labels):
        yy=y+25+i*rh;x=37
        if i%2==0:rect(37,yy,538,rh,hx('#F1F5F5'))
        if l:t(43,yy+rh/2+3,l,9.7,'AD',ink,widths[0]-11);x+=widths[0]
        for j in range(1,len(heads)):
            w=widths[j];field(x+3,yy+3,w-6,rh-6,prefix+'_'+str(i+1)+'_'+str(j+1),(l or 'Row '+str(i+1))+' / '+heads[j],rh>=40);x+=w


def signoff():
    start(8,'Sign-off','Who approves the next dollar?',
          'Choose one box per line. For a fix, record the missing evidence, who will supply it and when. For N/A, write down why the check does not apply.')
    labels='Scope,Order quality,Revenue,Returns,Costs,Recovery,Acquisition,Denominators,Allowance,Reconciliation,Downside,Ownership'.split(',')
    rect(37,144,538,25,teal)
    for x,label in zip([43,150,192,230,277],['Review','Pass','Fix','N/A','Evidence, owner and due date']):
        t(x,160,label,9.5,'AB',white)
    for i,label in enumerate(labels,1):
        y=169+(i-1)*34
        if i%2:rect(37,y,538,34,tint)
        t(43,y+20,label,10,'AD')
        for x,status in zip([154,192,230],['Pass','Fix','N/A']):
            c.acroForm.checkbox(name=f'check_{i}_{status}',tooltip=label+' / '+status,
                x=x,y=792-y-24,size=14,borderWidth=.7,borderColor=teal,
                fillColor=white,textColor=teal,forceBorder=True,buttonStyle='check')
        field(276,y+3,296,28,'decision_'+str(i),label+' evidence and owner')
    note(604,'release','Approved offer, spending limit and stop condition',47)
    row(686,[('name','Approved by',2),('date','Review date',1),('window','After returns close',1)])
    end()

def make(file,slug,person,topic,context,columns,steps):
    global c,forms,author,total,topic_name,url
    forms={};author=person;topic_name=topic
    url='https://www.zincdigital.co/blog/'+slug+'/'
    order=file=='order-acquisition-worksheet'
    if __name__=='order_worksheet' and not order:
        return
    total=len(steps)+int(order)
    c=canvas.Canvas(str(out/(file+'.pdf')),pagesize=(612,792),pageCompression=1,invariant=1)
    c.setTitle(topic+' worksheet | ZINC Digital')
    c.setAuthor(person+' | ZINC Digital')
    c.setCreator('ZINC Digital')
    for n,(section,title,intro,items,question,eyebrow,example) in enumerate(steps,1):
        start(n,section,title,intro)
        row(154,[('context',context,2),('reviewer','Reviewer',1),('date','Date',1)])
        grid(209,['Check',*columns],[130,174,234],items.split(';'),'record',38)
        note(560,'follow_up',question,60)
        tip(650,eyebrow,example,77)
        end()
    if order:signoff()
    c.save()

make("order-acquisition-worksheet", "what-can-you-afford-to-spend-on-an-order", "Kirk Musick, MS, MBA", "Order acquisition", "Offer and order group", ["Amount or finding","Source and date"], [
    ("Scope", "Which first orders belong together?", "Choose one product and offer. Find paid first orders in the store and keep the group fixed when a customer returns a purchase. Record your sources in this worksheet. It does not calculate. Use the companion tools for the arithmetic.", "Order dates and zone;Currency and market;Product and offer;Return window ends;Paid first orders;Distinct new customers;Tests and duplicates;Cancellations and costs", "Which orders did you set aside, and where did you record the cost of acquiring them?", "100 kettles, 100 first orders", "Keep order 1042 in the count even after a full merchandise refund. If IDs are missing, reconcile them before using the count as a customer total."),
    ("Revenue", "Match the refund to the sale", "Use the original sale date to group orders for this review. Keep the posting date in your books. Write down the starting sales metric before making any deductions.", "Gross merchandise;Discounts;Full refunds;Partial refunds;Net merchandise;Net shipping income;Revenue retained;Per original order", "What does the sales report already deduct? How did you check for double counting?", "Rebuild the example", "Eight returns at $90 and four price matches at $20 total $800. Only eight kettles came back. From $10,000 deduct $1,000 in discounts and $800 in refunds. Add $400 retained shipping for $8,600, or $86 per order."),
    ("Recovery", "What did the warehouse recover?", "Start with the cost of the goods shipped. Credit only stock with a verified value. Match return labels, carrier adjustments and retained processing fees to this group.", "Landed stock cost;Recovery confirmed;Stock cost after credit;Outbound delivery;Packing and picking;Retained fees;Handling and losses;Total order costs", "Which costs are still estimates? What would each order cost with no inventory credit?", "Ask for the receiving record", "Of eight kettles returned, five at $34 and one at $30 restore $200 in stock. Two have no recovery value. The four price matches have no return. Net product cost is $32 per original order, plus $18 in other costs."),
    ("Contribution", "What can go to paid media?", "Use per-order amounts from the same group. Write the agreed allowance for overhead and profit separately. Check your inputs in the calculator in step 4.", "Revenue retained;Order costs;Contribution;Contribution margin;Business allowance;Acquisition limit;Other acquisition;Media limit", "Who approved the allowance? How would a late fee or missing invoice change it?", "Keep a margin for the business", "The example leaves $36 before acquisition. Reserve $12 for the business and $6 for other acquisition work. That leaves $18 for media, or $16 until the stock credit is confirmed."),
    ("Acquisition", "Can you trace the spend back?", "Collect spend for the group, including a documented share of acquisition costs outside the ad platform. Enter the verified counts in step 5 and reconcile to the invoices.", "Original first orders;Distinct customers;Media spend;Other acquisition;Media per order;Total CAC per buyer;Left for business;Gap to requirement", "How did you allocate shared work and account for spend on people who never bought?", "Test both amounts", "At $1,800 in ads and $600 in other acquisition costs, 100 buyers cost $24 each. Spending $2,500 on media would leave $500 for the business, $700 below the required $1,200."),
    ("Return on ad spend", "What does the account call a sale?", "Trace one purchase into the ad account. Check whether discounts, shipping and refunds are reflected in the conversion value. Compare both bases in step 6.", "Retained per order;Reported per order;Break-even ad cost;Chosen media limit;Retained break-even;Reported break-even;Retained ROAS needed;Reported ROAS needed", "What accounts for the gap? Which value would the bidding system actually receive?", "Match the numerator", "The example allows $30 in media at break-even and $18 with the reserve. At $18, $86 retained requires 4.78× and $90 reported requires 5.00×. A nonpositive limit has no usable target."),
    ("Promotion", "Can the offer carry its own cost?", "Start from the limit in step 4. Enter only changes from that offer. Compare the revised limit with the proposed media cost before signing off on a promotion.", "Current media limit;Extra discount;Extra refunds;Extra handling;Extra delivery;Revised limit;Proposed ad cost;Gap to requirement", "What would make you pause the offer? Specify the amount, evidence and person watching it.", "A $5 coupon and $2 extra delivery", "The $18 allowance falls to $11. If ads still cost $18, only $5 remains for the business. Repeat with a higher return cost before approving the offer."),
])

make("service-visit-acceptance", "scope-first-business-app-workflow", "Kirk Musick, MS, MBA", "Service visits", "Visit ID and test version", ["Expected result","Observed result or evidence"], [
    ("Boundary", "When is the visit really complete?", "Walk through a recent job with dispatch, a technician and the office. Use a fictional record for tests. Ask the office to point to the evidence it needs before releasing a job for billing.", "Customer request;Start of workflow;Completion evidence;Attempt without work;Current workaround;Billing handoff;Person waiting;Outside this release", "Where did the last visit disappear from view? Who still owed the customer an answer?", "V-101 at the gate", "The technician arrived but could not get in. The office still owes a visit. A closed schedule entry alone would give the wrong answer."),
    ("History", "Can you follow one visit end to end?", "Keep one service obligation and log each attempt. Record the state, actor, time and evidence for each change. Save one line per action in the companion CSV.", "Request received;A assigned;Access refused;Return recorded;Access confirmed;B assigned;Work completed;Office acceptance", "Which identifier survives a rebooking? How will the office recover the first attempt?", "Follow the same number", "V-101 has two attempts and one completion. Expect no billing entry before office approval. Once the office accepts B’s evidence, verify one reference in test billing."),
    ("Permissions", "Who can change the record?", "Run each test using the role that would perform it. Record one action that should work and one that should be refused. Check saved history as well as the screen.", "Dispatch;Assigned technician;Former technician;Office;Supervisor;Unassigned user;Correction history;Restricted details", "Who can correct a mistake without erasing the original entry? What will be logged?", "Test the refusal", "Leave the original screen open after reassignment. A missing button on the new schedule cannot tell you whether the old screen can still save."),
    ("Exception", "Where did the missing visit go?", "Have the technician return a visit without closing it. Check the dispatch queue and billing separately. In the step 4 calculator, use one shift and one definition of an exit.", "Open at start;New returns;Exits from queue;Expected at end;Observed at end;Missing IDs;Unexpected IDs;Next person to act", "Who phones the customer? Record the promised time and how dispatch will see it.", "Reconcile by visit ID", "Seven open plus five returns less eight resolved leaves four. If you see three, compare the two ID lists. Even matching totals can hide one missing and one unexpected visit."),
    ("Retest", "Can an old assignment still save?", "Open V-102 as A and keep an unsaved note. Transfer it to B from a second session. Try saving the old note. Tap Complete twice on V-101. Inspect test billing before and after office acceptance. Retry the handoff.", "A’s first screen;B’s assignment;A’s attempted save;History after refresh;B’s current view;V-101 before approval;After office approval;Handoff retry", "What changed in the saved record? Record any duplicate, its owner and the retest ID.", "Check both ends", "V-102 should refuse A’s edit. For V-101, look for zero billing entries before approval, one after it and the same single reference after the retry."),
    ("Pilot", "Is the crew ready to use it?", "Run the six cases on both phones. Use V-103 for a clean visit, V-104 for missing paperwork and V-105 for a time correction. Count each case per phone once. Critical unresolved cases must be failed or untested.", "Cases planned;Passed;Failed;Untested;Critical unresolved;Fallback owner;Stop condition;Retest date", "Release, limit the pilot or hold? Record the reason, approver and next check.", "Read the failed row aloud", "Ten passes, one failure and one case waiting means 11 of 12 ran. Hold the pilot if a visit reaches billing twice or before the office accepts the evidence."),
])

make("editorial-plan-review", "what-ai-discovery-changes-editorial-plan", "Wendy Funnell", "Editorial planning", "Page or brief", ["What you found","Source or next action"], [
    ("The question", "What did the customer actually ask?", "Bring an anonymised question from a call or a showroom visit. Keep the customer’s wording. Write down the decision they had to make and the page you would send them today.", "Customer’s words;Decision at stake;When it came up;Source of question;Existing page;Current answer;What is missing;Who can confirm it", "What would somebody still need to ring the showroom about after reading the page?", "A question about the sink", "“How long will we be without the sink?” may be a question about where the family can stay. Ask what the customer needs to arrange before commissioning an article."),
    ("Visibility", "Which page did the answer use?", "Keep the property, page, report and filters the same across comparable dates. Note what the report covers. Enter impressions and clicks in step 2 only if you have both figures.", "Report and dates;Page and filters;Earlier impressions;Earlier clicks;Later impressions;Later clicks;Change in rate;Source of any visits", "What did you actually observe? What would you need to know before connecting it to an enquiry?", "Read the numbers together", "12 clicks from 400 impressions is 3%. Fifteen from 600 is 2.5%. There were three more clicks while the rate fell half a percentage point. A missing report supplies neither a count nor a rate."),
    ("Interview", "Walk through Tuesday morning", "Ask the fitter to describe the last installation. For each answer, find the document that supports it. Ask when a different worktop, fitting or arrangement would change the answer.", "Who agrees the date;When water goes off;Worktop sequence;Sink installation;Who books plumbing;Reconnection;What could delay it;Who tells the family", "Which sentence would the fitter refuse to promise to every household?", "Ask for the exception", "Read back “Everyone can use the new sink on Wednesday.” If the fitter hesitates, write down the condition you left out and get it checked."),
    ("The edit", "Which paragraph needs work?", "Open the existing service page. Choose a passage where the reader needs to make a decision. Draft the replacement below. Use a separate brief only when there is a separate job for the reader.", "Page and heading;Current wording;Customer decision;Confirmed fact;Important exception;Useful next action;Link to add;Person signing off", "Draft the replacement in words the customer would use. Include the condition that affects the date.", "Check it with reception", "Ask a colleague to answer the next call using only your draft. If they still need to invent a date, go back to the fitter."),
    ("Source check", "Does the answer keep the condition?", "Save the exact question, date and context of one observation. Put the answer beside the paragraph it cites. Follow the link and check the wording on the page a visitor reaches.", "Question and date;Service and location;Answer excerpt;Cited address;Published wording;Missing qualification;Conflicting source;Correction and owner", "What would the reader now believe? Decide whether the page needs a change.", "A citation can still mislead", "“On Wednesday” and “after the worktop is fitted and the plumber has reconnected the sink” give a family different things to plan around. Check the meaning before counting a mention."),
    ("Next review", "How will you spend next Tuesday?", "Agree what counts as an enquiry showing confusion. Count each suitable enquiry once. Compare equal periods using the same source and definition in step 6. Keep visits and appearances separate.", "Earlier enquiries;Earlier cases;Later enquiries;Later cases;Visibility evidence;Visits identified;Enquiry evidence;Other changes", "Keep, revise, combine or commission? Name the reason, the editor and the next review date.", "Listen to the six remaining calls", "Eight out of 20 is 40%. Six out of 30 is 20%. The share fell 20 percentage points. Read what the six people asked before giving the new wording the credit."),
])

make("ga4-order-audit", "ga4-ecommerce-event-validation", "Kirk Musick, MS, MBA", "GA4 order audit", "Test ID and property", ["Expected or reference","Observed or evidence"], [
    ("Receipt", "What should GA4 receive?", "Use an authorised test property and a unique test order. Leave personal details out. List the discounted unit price, quantity, shipping and tax separately. Check the expected purchase in step 1.", "Order ID and currency;Item or variant ID;Price less discount;Quantity;Shipping and tax;Paid at checkout;Expected value;Observed value", "Which receipt line supplies each field? Where would a $10 difference come from?", "Two black bags", "TEST-1001 contains two BAG-BLK units at $30. Merchandise is $60. Shipping of $6 and tax of $4 bring the amount paid to $70. Compare purchase value with $60."),
    ("Basket", "Find the first wrong event", "Use a clean test cart. Change the quantity one unit at a time. Log the item ID, unit price and quantity at each action. Mark optional events you don’t collect as out of scope.", "Selected variant;view_item;First add_to_cart;Second unit added;view_cart;begin_checkout;Order accepted;purchase", "At which action did the item, price or quantity first disagree with the store?", "One more bag", "Adding a second unit changes the basket to two. If an add event describes that change, the quantity added is one. The purchase should contain two units."),
    ("Debugging", "Where did the evidence stop?", "Record the test property, stream, consent state and time. Trace the same transaction from the store into the outgoing request and DebugView. Reserve a separate check for processed reports.", "Property and stream;Test device and time;Consent and filters;Store confirmation;Tag or integration;Outgoing request;DebugView device;Event parameters", "What did you see at the last successful point? Who can inspect the next one?", "Follow the ID", "A trigger firing does not establish that GA4 received the right value. Check the destination and payload before looking for the transaction in processed data."),
    ("Duplicates", "Was there a second sale?", "Count orders, sends and reported IDs separately. Refresh the confirmation page. Then create a genuinely new test order and verify that the store issues it a different ID.", "Original order ID;Original sends;After reload;Second order ID;Second order sends;Sending integrations;Processed IDs;Duplicate evidence", "Which integration owns purchase? What will you repeat to verify that the extra send is gone?", "One order, two sends", "A single transaction in a report can mask duplicate submissions. Check the outgoing events on reload even when the count in the report looks right."),
    ("Refund", "Where did the credit land?", "Return one unit. Use the original transaction ID and the credited item. Compare merchandise with the refund event in step 5. Match the full customer credit to the store separately.", "Original ID;Item and quantity;Refunded unit price;Shipping credited;Tax credited;Customer credit;Observed refund value;Merchandise left", "What did the payment record show? Which event and processed report still need checking?", "One bag back", "If only the $30 bag is credited, refund merchandise is $30 and $30 of merchandise remains. Record tax and delivery only to the extent actually refunded."),
    ("Reconciliation", "Which transactions are missing?", "Allow processing time. Match the dates, time zone, currency and order definitions. Count distinct IDs in each list and in their intersection. Inspect duplicates and values separately.", "Date range and zone;Filters and exclusions;Store IDs;GA4 IDs;Shared IDs;Only in store;Only in GA4;Value differences", "List the discrepancies, their owners and the date you will repeat the comparison.", "A gap of one can hide three exceptions", "Check one purchase, $60 gross item revenue and $30 item revenue after the refund. With 20 store IDs, 19 GA4 IDs and 18 shared, two appear only in the store and one only in GA4."),
])
