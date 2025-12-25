const units = [
    {
        "id": 1,
        "title": "Unit 1: Introduction to Accounting",
        "content": `
      <h3>Goal of this Unit</h3>
      <p>Welcome to the first unit! By the end of this lesson, you will understand what accounting is, why we need it, and the basic rules that every accountant follows.</p>

      <h3>1. What is Accounting?</h3>
      <p>Imagine you have a small shop. You buy goods, sell them, pay rent, and pay electricity bills. At the end of the month, you want to know: <em>"Did I make a profit or a loss?"</em></p>
      <p><strong>Accounting</strong> is the system that answers this question. It is often called the "Language of Business."</p>
      <p><strong>Definition:</strong> Accounting is an information system that identifies, records, and communicates the economic events of an organization to interested users.</p>
      
      <h4>The Two Main Goals:</h4>
      <ol>
        <li><strong>Profitability:</strong> Calculating if the business made money (Profit) or lost money (Loss).</li>
        <li><strong>Financial Position:</strong> Showing exactly what the business owns (Assets) and what it owes (Liabilities) at a specific time.</li>
      </ol>

      <h3>2. Who Uses Accounting Information?</h3>
      <p>Many people need to see the accounting reports. We call them "Users":</p>
      <ul>
        <li><strong>Internal Users (Inside the company):</strong> Managers and owners need it to make decisions (e.g., "Can we afford to hire a new employee?").</li>
        <li><strong>External Users (Outside the company):</strong>
          <ul>
            <li><em>Investors:</em> Want to know if the business is safe to invest in.</li>
            <li><em>Creditors (Banks):</em> Want to know if the business can pay back a loan.</li>
            <li><em>Government:</em> Needs to know how much tax to collect.</li>
          </ul>
        </li>
      </ul>

      <h3>3. The Basic Accounting Equation</h3>
      <p>This is the most important rule in accounting. You must memorize it!</p>
      <div style="background: var(--bg-body); padding: 1.5rem; border-radius: 8px; text-align: center; border: 2px solid var(--primary);">
        <h3 style="margin:0; color: var(--primary);">Assets = Liabilities + Owner's Equity</h3>
        <p style="margin-top:0.5rem;">(الأصول = الالتزامات + حقوق الملكية)</p>
      </div>
      <ul>
        <li><strong>Assets (الأصول):</strong> Things the business owns (Cash, Cars, Buildings, Inventory).</li>
        <li><strong>Liabilities (الالتزامات):</strong> Debts the business owes to others (Bank Loans, Unpaid Bills).</li>
        <li><strong>Owner's Equity (حقوق الملكية):</strong> The owner's claim on the assets (Capital).</li>
      </ul>

      <h3>4. Key Principles & Assumptions</h3>
      <p>To make sure everyone does accounting the same way, we follow specific rules:</p>
      <ul>
        <li><strong>Historical Cost Principle:</strong> If you buy a car for $10,000, you record it at $10,000. Even if the value changes later to $12,000, it stays at $10,000 in the books.</li>
        <li><strong>Going Concern Assumption:</strong> We assume the business will continue running forever. We do not expect it to close tomorrow.</li>
        <li><strong>Monetary Unit Assumption:</strong> We only record things that can be expressed in money. We don't record "employee morale" because we can't put a price tag on it.</li>
      </ul>
    `,
        "summary": [
            "Accounting is the 'Language of Business' used to record financial transactions.",
            "The main goals are to find out Profit/Loss and check Financial Position.",
            "Users can be Internal (Managers) or External (Banks, Investors).",
            "The Golden Rule: Assets = Liabilities + Owner's Equity.",
            "Historical Cost Principle: Always record assets at their original purchase price."
        ],
        "terms": [
            { "term": "Accounting", "definition": "System of recording and summarizing financial events." },
            { "term": "Assets", "definition": "Resources owned by the business (e.g., Cash, Land)." },
            { "term": "Liabilities", "definition": "Debts or obligations owed to others." },
            { "term": "Owner's Equity", "definition": "The owner's investment in the business." },
            { "term": "Historical Cost", "definition": "Recording an asset at the price you paid for it." }
        ],
        "quiz": [
            {
                "question": "If a business buys a machine for $5,000, but next year it is worth $6,000, at what value does it stay in the books?",
                "options": [
                    "$6,000 (Market Value)",
                    "$5,000 (Historical Cost)",
                    "$5,500 (Average)",
                    "$0"
                ],
                "answer": 1
            },
            {
                "question": "Which of the following is an External User?",
                "options": [
                    "Marketing Manager",
                    "Store Manager",
                    "Bank (Creditor)",
                    "CEO"
                ],
                "answer": 2
            },
            {
                "question": "The Accounting Equation is:",
                "options": [
                    "Assets = Liabilities - Equity",
                    "Liabilities = Assets + Equity",
                    "Assets = Liabilities + Equity",
                    "Equity = Assets + Liabilities"
                ],
                "answer": 2
            }
        ]
    },
    {
        "id": 2,
        "title": "Unit 2: Analyzing & Recording Transactions",
        "content": `
      <h3>Content Overview</h3>
      <p>In this unit, we learn the <strong>Double Entry System</strong>. This is the logic used by every accounting software in the world. It ensures our equation <em>(Assets = Liabilities + Equity)</em> always stays balanced.</p>

      <h3>1. The Double Entry System</h3>
      <p>Every single transaction affects <strong>at least two</strong> accounts. </p>
      <ul>
        <li>One account receives a benefit (Debit).</li>
        <li>One account gives a benefit (Credit).</li>
        <li><strong>Total Debit Amount MUST equal Total Credit Amount.</strong></li>
      </ul>

      <h3>2. Understanding Debit and Credit</h3>
      <p>Don't think of "Debit" as "good" or "Credit" as "bad". Think of them as "Left Side" and "Right Side".</p>
      
      <table border="1" style="width:100%; border-collapse: collapse; margin-top: 1rem; border-color: var(--border);">
        <tr style="background: var(--bg-sidebar); color: #fff;">
          <th style="padding: 10px;">Account Type</th>
          <th style="padding: 10px;">To Increase (+)</th>
          <th style="padding: 10px;">To Decrease (-)</th>
        </tr>
        <tr>
          <td style="padding: 10px;"><strong>Assets</strong> (Cash, Land)</td>
          <td style="padding: 10px; color: var(--secondary);">Debit</td>
          <td style="padding: 10px; color: #ef4444;">Credit</td>
        </tr>
        <tr>
          <td style="padding: 10px;"><strong>Expenses</strong> (Rent, Salaries)</td>
          <td style="padding: 10px; color: var(--secondary);">Debit</td>
          <td style="padding: 10px; color: #ef4444;">Credit</td>
        </tr>
        <tr>
          <td style="padding: 10px;"><strong>Liabilities</strong> (Loans)</td>
          <td style="padding: 10px; color: #ef4444;">Credit</td>
          <td style="padding: 10px; color: var(--secondary);">Debit</td>
        </tr>
        <tr>
          <td style="padding: 10px;"><strong>Revenue</strong> (Sales)</td>
          <td style="padding: 10px; color: #ef4444;">Credit</td>
          <td style="padding: 10px; color: var(--secondary);">Debit</td>
        </tr>
        <tr>
          <td style="padding: 10px;"><strong>Capital</strong></td>
          <td style="padding: 10px; color: #ef4444;">Credit</td>
          <td style="padding: 10px; color: var(--secondary);">Debit</td>
        </tr>
      </table>

      <h3>3. Practical Examples</h3>
      
      <h4>Example A: Capital Investment</h4>
      <p><strong>Transaction:</strong> Simple Steps starts business with $10,000 Cash.</p>
      <ul>
        <li><strong>Analysis:</strong> Cash (Asset) Increases. Capital (Equity) Increases.</li>
        <li><strong>Rule:</strong> Increase Asset = Debit. Increase Capital = Credit.</li>
        <li><strong>Entry:</strong> Dr. Cash 10,000 / Cr. Capital 10,000.</li>
      </ul>

      <h4>Example B: Buying Furniture</h4>
      <p><strong>Transaction:</strong> Bought office furniture for $2,000 Cash.</p>
      <ul>
        <li><strong>Analysis:</strong> Furniture (Asset) Increases. Cash (Asset) Decreases.</li>
        <li><strong>Rule:</strong> Increase Asset = Debit. Decrease Asset = Credit.</li>
        <li><strong>Entry:</strong> Dr. Furniture 2,000 / Cr. Cash 2,000.</li>
      </ul>
    `,
        "summary": [
            "Every transaction has two sides: Debit (Dr.) and Credit (Cr.).",
            "Total Debits must always equal Total Credits.",
            "To increase an Asset or Expense, you Debit it.",
            "To increase a Liability, Revenue, or Capital, you Credit it.",
            "Memorize the table: Assets/Expenses are friends (Debit nature), Liabilities/Revenue/Capital are friends (Credit nature)."
        ],
        "terms": [
            { "term": "Double Entry", "definition": "System where every transaction affects at least two accounts." },
            { "term": "Debit (Dr.)", "definition": "The left side of an account. Increases Assets and Expenses." },
            { "term": "Credit (Cr.)", "definition": "The right side of an account. Increases Liabilities, Revenue, Capital." },
            { "term": "T-Account", "definition": "A visual tool to analyze the effects of transactions on an account." }
        ],
        "quiz": [
            {
                "question": "You paid $500 Cash for Rent. How do you record this?",
                "options": [
                    "Debit Rent, Credit Cash",
                    "Debit Cash, Credit Rent",
                    "Debit Capital, Credit Cash",
                    "Debit Rent, Credit Loans"
                ],
                "answer": 0
            },
            {
                "question": "To INCREASE a Liability account, you should:",
                "options": [
                    "Debit it",
                    "Credit it",
                    "Delete it",
                    "Ignore it"
                ],
                "answer": 1
            },
            {
                "question": "Which two accounts are affected if you buy a Car for Cash?",
                "options": [
                    "Car (Asset) and Capital (Equity)",
                    "Car (Asset) and Cash (Asset)",
                    "Cash (Asset) and Revenue (Income)",
                    "Expenses and Cash"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 3,
        "title": "Unit 3: The Accounting Cycle",
        "content": `
      <h3>The Life of a Transaction</h3>
      <p>The <strong>Accounting Cycle</strong> is the step-by-step process of recording business activities. It happens every month or year. Think of it as a journey.</p>
      
      <h4>Step 1: Source Documents</h4>
      <p>Nothing is recorded without proof. We need a receipt, invoice, or check stub. This is called the "Source Document".</p>
      
      <h4>Step 2: The Journal (The Diary)</h4>
      <p>Also called the <em>Book of Original Entry</em>. We record transactions <strong>chronologically</strong> (by date).</p>
      <p><em>Format:</em> Date | Account Name | Debit | Credit.</p>
      
      <h4>Step 3: The Ledger (The Sorting Hat)</h4>
      <p>The Journal is a mess of mixed dates. The <strong>Ledger</strong> organizes everything by account.</p>
      <ul>
        <li>All "Cash" changes go to the Cash Account.</li>
        <li>All "Salaries" changes go to the Salaries Account.</li>
      </ul>
      
      <h4>Step 4: Trial Balance</h4>
      <p>At the end of the month, we list the balance of every account to check if <strong>Total Debits = Total Credits</strong>.</p>
      
      <h4>Step 5: Financial Statements</h4>
      <p>Finally, we prepare the reports for the boss (Income Statement & Balance Sheet).</p>

      <h3>How to Journalize (Detailed Steps)</h3>
      <ol>
        <li><strong>Read</strong> the transaction: "Paid $100 for telephone bill."</li>
        <li><strong>identify</strong> accounts: Telephone Expense (Expense) and Cash (Asset).</li>
        <li><strong>Determine</strong> Increase/Decrease: Expense increased (we used the phone), Cash decreased (we paid).</li>
        <li><strong>Apply</strong> Rules: Increase Expense -> Debit. Decrease Asset -> Credit.</li>
        <li><strong>Write</strong>:
          <br>Dr. Telephone Expense ... 100
          <br>Cr. Cash ........................... 100
        </li>
      </ol>
    `,
        "summary": [
            "The Accounting Cycle is the roadmap from transaction to financial report.",
            "It always starts with a Source Document (Proof).",
            "Step 2 (Journal) records by Date.",
            "Step 3 (Ledger) records by Account Topic.",
            "Step 4 (Trial Balance) checks the math accuracy."
        ],
        "terms": [
            { "term": "Accounting Cycle", "definition": "Repeated set of steps to record and report financial info." },
            { "term": "Source Document", "definition": "Evidence that a transaction occurred (Receipt, Invoice)." },
            { "term": "Classification", "definition": "Grouping transactions into specific accounts (Ledger)." },
            { "term": "Chronological", "definition": "Arranged in order of time (Date wise)." }
        ],
        "quiz": [
            {
                "question": "Which book records transactions by Date?",
                "options": [
                    "The Ledger",
                    "The Balance Sheet",
                    "The Journal",
                    "The Trial Balance"
                ],
                "answer": 2
            },
            {
                "question": "Transferring information from the Journal to the Ledger is called:",
                "options": [
                    "Journalizing",
                    "Posting",
                    "Balancing",
                    "Auditing"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 4,
        "title": "Unit 4: Merchandising (Buying & Selling)",
        "content": `
      <h3>What is a Merchandising Business?</h3>
      <p>A business that buys finished goods and sells them for a higher price (like a Supermarket or Clothing Store). They don't make the product; they just trade it.</p>

      <h3>Sales Transactions</h3>
      <p>When we sell goods, we earn <strong>Revenue</strong>.</p>
      <ul>
        <li><strong>Sales Revenue:</strong> The total amount of sales.</li>
        <li><strong>Sales Returns:</strong> Sometimes customers return broken items. We must record this as a reduction in sales.</li>
        <li><strong>Sales Discount:</strong> Use this to encourage customers to pay quickly!</li>
      </ul>

      <h3>Understanding "2/10, n/30"</h3>
      <p>You will often see terms like <strong>2/10, n/30</strong> on an invoice. What does it mean?</p>
      <ul>
        <li><strong>2:</strong> You get a 2% discount...</li>
        <li><strong>/10:</strong> ...if you pay within 10 days.</li>
        <li><strong>n/30:</strong> Otherwise, the "net" (full) amount is due in 30 days.</li>
      </ul>
      <p><em>Example:</em> You sell $1,000 goods on credit. If the customer pays in 5 days, they only pay $980 ($1,000 - 2%). If they pay in 20 days, they pay full $1,000.</p>

      <h3>Purchases Transactions</h3>
      <p>When we buy goods to resell, we use the <strong>Purchases</strong> account (an Expense).</p>
      <p><strong>Cost of Goods Sold (COGS):</strong> The formula to find out the real cost of what we bought:</p>
      <div style="background: var(--bg-body); padding: 1rem; border-left: 4px solid var(--secondary);">
        Net Purchases = (Purchases + Freight In) - (Returns + Discounts)
      </div>
    `,
        "summary": [
            "Merchandising companies buy and sell goods.",
            "Net Sales = Total Sales minus Sales Returns and Discounts.",
            "Credit Terms (2/10, n/30) offer a discount for early payment.",
            "Freight In (Shipping cost) adds to the cost of purchases."
        ],
        "terms": [
            { "term": "Merchandise Inventory", "definition": "Goods held for sale to customers." },
            { "term": "Credit Terms", "definition": "Rules for payment (e.g., how many days you have to pay)." },
            { "term": "Sales Return", "definition": "Goods returned by a customer (Reduces revenue)." },
            { "term": "Freight In", "definition": "Shipping cost to bring goods to the store (Adds to cost)." }
        ],
        "quiz": [
            {
                "question": "What does '3/15, n/60' mean?",
                "options": [
                    "30% discount if paid in 15 days",
                    "3% discount if paid within 15 days, full amount in 60 days",
                    "Pay 3 times in 15 days",
                    "No discount allowed"
                ],
                "answer": 1
            },
            {
                "question": "If a customer returns damaged goods, which account do we use?",
                "options": [
                    "Sales Revenue",
                    "Sales Returns & Allowances",
                    "Cash",
                    "Bad Debt"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 5,
        "title": "Unit 5: The Ledger (T-Accounts)",
        "content": `
      <h3>What is the Ledger?</h3>
      <p>If the Journal is a "Diary" of events, the <strong>Ledger</strong> is the "Folder" system. Every account has its own page (or folder) in the ledger.</p>
      <ul>
        <li>Page 1: Cash</li>
        <li>Page 2: Capital</li>
        <li>Page 3: Rent Expense</li>
      </ul>

      <h3>The T-Account Format</h3>
      <p>Accountants use a "T" shape to represent a ledger account.</p>
      <div style="font-family: monospace; white-space: pre; background: var(--bg-body); padding: 1rem; text-align: center;">
          Account Name
      ---------------------
       Left Side | Right Side
        (Debit)  |  (Credit)
      </div>
      
      <h3>Balancing an Account</h3>
      <p>At the end of the month, we want to know how much is left (The Balance).</p>
      <ol>
        <li>Add up all numbers on the Debit side.</li>
        <li>Add up all numbers on the Credit side.</li>
        <li>Subtract the smaller side from the bigger side.</li>
      </ol>
      <p><em>Example Cash:</em> Debit total $10,000 (Money in). Credit total $8,000 (Money out). Balance = $2,000 (Debit Balance). This means we have $2,000 left.</p>

      <h3>The Trial Balance</h3>
      <p>This is just a list. We list every account name and its final balance.</p>
      <p><strong>Goal:</strong> Check if Total Debits = Total Credits.</p>
      <p><em>Warning:</em> Even if it balances, there could still be mistakes! (e.g., if you forgot to record a transaction entirely, the trial balance will still equal, but it's wrong).</p>
    `,
        "summary": [
            "The Ledger groups transactions by topic (Account).",
            "Posting is moving info from Journal to Ledger.",
            "T-Accounts help visual Debits and Credits.",
            "The Trial Balance proves that Debits equal Credits (Mathematical Accuracy)."
        ],
        "terms": [
            { "term": "Posting", "definition": "Copying amounts from the journal to the ledger." },
            { "term": "Ledger Balance", "definition": "The difference between total debits and total credits in an account." },
            { "term": "Trial Balance", "definition": "A list of all accounts and their balances to check accuracy." }
        ],
        "quiz": [
            {
                "question": "If Cash has $5,000 Debit and $2,000 Credit, what is the balance?",
                "options": [
                    "$7,000 Credit",
                    "$3,000 Credit",
                    "$3,000 Debit",
                    "$7,000 Debit"
                ],
                "answer": 2
            },
            {
                "question": "Does a balanced Trial Balance prove there are NO errors?",
                "options": [
                    "Yes, absolutely",
                    "No, entire transactions could be missing",
                    "Yes, if signed by a manager",
                    "Only in computer systems"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 6,
        "title": "Unit 6: Subsidiary Books (Cash Book)",
        "content": `
      <h3>Why do we need Subsidiary Books?</h3>
      <p>In a big company, the Journal gets too huge. So, we split it into smaller, special journals called <strong>Subsidiary Books</strong>.</p>
      <ul>
        <li><strong>Cash Book:</strong> Only for Cash/Bank receipt & payment.</li>
        <li><strong>Sales Book:</strong> Only for selling goods on credit.</li>
        <li><strong>Purchases Book:</strong> Only for buying goods on credit.</li>
      </ul>

      <h3>The Three Column Cash Book</h3>
      <p>This is the most common format. It functions as both a Journal and a Ledger for Cash. On each side (Debit and Credit), there are three money columns:</p>
      <ol>
        <li><strong>Cash Column:</strong> For actual paper money.</li>
        <li><strong>Bank Column:</strong> For checks and transfers.</li>
        <li><strong>Discount Column:</strong> To record prompt payment discounts.</li>
      </ol>

      <h3>Contra Entry (The Tricky Part!)</h3>
      <p>What happens if you take cash from your office safe and put it into the bank account?</p>
      <ul>
        <li>Bank Increases (Debit Bank).</li>
        <li>Cash Decreases (Credit Cash).</li>
      </ul>
      <p>Since both accounts are in the SAME book, we call this a <strong>Contra Entry</strong> (marked with 'C'). We record it on both sides of the Cash Book at the same time.</p>
    `,
        "summary": [
            "Subsidiary books are used to split up a large journal.",
            "The Cash Book records all money flowing in and out.",
            "It has columns for Cash, Bank, and Discount.",
            "A Contra Entry happens when money moves between Office Cash and Bank."
        ],
        "terms": [
            { "term": "Subsidiary Book", "definition": "Special journal for frequent transactions (Sales, Cash, etc)." },
            { "term": "Contra Entry", "definition": "A transaction that affects both Cash and Bank columns." },
            { "term": "Dishonored Check", "definition": "A check that the bank refuses to pay (bounced check)." }
        ],
        "quiz": [
            {
                "question": "Where do we record Credit Sales?",
                "options": [
                    "Cash Book",
                    "Sales Book",
                    "Purchases Book",
                    "Petty Cash Book"
                ],
                "answer": 1
            },
            {
                "question": "If you withdraw cash from the Bank for office use, it is:",
                "options": [
                    "A Personal Drawing",
                    "A Contra Entry",
                    "A Sales Transaction",
                    "An Error"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 7,
        "title": "Unit 7: The Petty Cash Book",
        "content": `
      <h3>Small Expenses Matter!</h3>
      <p>Imagine writing a bank check to buy tea or a pen for $1. That is a waste of time using the main checkbook. Instead, companies keep a small bag of cash for these tiny expenses. This is <strong>Petty Cash</strong> (Petty means "small").</p>

      <h3>The Imprest System</h3>
      <p>This is a smart way to control petty cash. Here is how it works:</p>
      <ol>
        <li><strong>Start:</strong> The boss gives the Petty Cashier a fixed "Float" (e.g., $100) on Jan 1st.</li>
        <li><strong>Spend:</strong> During the month, the cashier pays for stamps ($10), tea ($5), and pencils ($15). Total spent = $30.</li>
        <li><strong>Balance:</strong> Cashier has $70 left in the box ($100 - $30).</li>
        <li><strong>Reimburse:</strong> On Feb 1st, the boss gives another $30 check to the cashier.</li>
        <li><strong>Result:</strong> The box has $100 again ($70 + $30).</li>
      </ol>
      <p>The system restores the float to its original amount every month.</p>
    `,
        "summary": [
            "Petty Cash is for small payments (Postage, Stationary, Taxi).",
            "It prevents cluttering the main Cash Book with tiny amounts.",
            "The Imprest System keeps the fund constant by reimbursing exactly what was spent."
        ],
        "terms": [
            { "term": "Float", "definition": "The fixed starting amount of money in Petty Cash." },
            { "term": "Imprest System", "definition": "Method of refilling petty cash to the original float amount." },
            { "term": "Petty Cashier", "definition": "Employee responsible for small cash payments." }
        ],
        "quiz": [
            {
                "question": "Why do companies use Petty Cash?",
                "options": [
                    "To pay large salaries",
                    "To avoid writing checks for very small expenses",
                    "To hide money from taxes",
                    "To buy large machines"
                ],
                "answer": 1
            },
            {
                "question": "If the float is $200 and you spent $50, how much does the Head Cashier give you to restore it?",
                "options": [
                    "$200",
                    "$150",
                    "$50",
                    "$0"
                ],
                "answer": 2
            }
        ]
    },
    {
        "id": 8,
        "title": "Unit 8: Accounting for Assets",
        "content": `
      <h3>What makes an Asset?</h3>
      <p>An asset is something the business owns that will help it make money in the future.</p>

      <h3>Types of Assets</h3>
      <h4>1. Fixed Assets (Long-term)</h4>
      <p>We keep these for more than one year. We use them to work, not to sell.</p>
      <ul>
        <li><strong>Tangible:</strong> You can touch them (Cars, Buildings, Computers).</li>
        <li><strong>Intangible:</strong> You cannot touch them (Patents, Brand Names/Copyrights). They have value because they give legal rights.</li>
      </ul>

      <h4>2. Current Assets (Short-term)</h4>
      <p>We plan to convert these into cash quickly (within one year).</p>
      <ul>
        <li>Inventory (Stock).</li>
        <li>Accounts Receivable (Money customers owe us).</li>
        <li>Cash itself.</li>
      </ul>

      <h3>Calculating the Cost of an Asset</h3>
      <p>When you buy a machine, the cost is not just the price tag. It is <strong>everything</strong> you pay to get it working.</p>
      <div style="background: var(--bg-body); padding: 1rem; border: 1px dashed var(--border);">
        <strong>Formula:</strong><br>
        List Price - Discount + Shipping + Installation + Taxes = <strong>Total Asset Cost</strong>
      </div>
      <p><em>Example:</em> Machine Price $10,000. Shipping $500. Installation $200. Total Cost recorded in books = $10,700.</p>
    `,
        "summary": [
            "Assets are classified into Fixed (Non-current) and Current.",
            "Tangible assets have physical form; Intangible assets do not.",
            "Cost of Asset includes price, shipping, taxes, and installation.",
            "Repairs done AFTER the machine is working are Expense, not Asset cost."
        ],
        "terms": [
            { "term": "Tangible Asset", "definition": "Physical assets like land, buildings, and equipment." },
            { "term": "Intangible Asset", "definition": "Non-physical rights like patents, copyrights, and goodwill." },
            { "term": "Current Asset", "definition": "Assets expected to be sold or used within one year." },
            { "term": "Capital Expenditure", "definition": "Money spent to buy or improve a long-term asset." }
        ],
        "quiz": [
            {
                "question": "Which of these is a Current Asset?",
                "options": [
                    "Factory Building",
                    "Delivery Truck",
                    "Inventory (Stock)",
                    "Land"
                ],
                "answer": 2
            },
            {
                "question": "You bought a machine for $5000 and paid $100 for delivery. What is the recorded cost?",
                "options": [
                    "$5000",
                    "$5100",
                    "$4900",
                    "$100"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 9,
        "title": "Unit 9: Depreciation (Wear & Tear)",
        "content": `
      <h3>What is Depreciation?</h3>
      <p>Nothing lasts forever. A car bought today for $20,000 will not be worth $20,000 in 5 years. It gets old, rusty, and worn out.</p>
      <p><strong>Depreciation</strong> is how we record this loss of value as an Expense over time. We distribute the cost over the years we use it.</p>

      <h3>Important Terms</h3>
      <ul>
        <li><strong>Cost:</strong> What you paid ($20,000).</li>
        <li><strong>Useful Life:</strong> How long you expect to use it (e.g., 5 years).</li>
        <li><strong>Scrap (Residual) Value:</strong> What you can sell it for as junk at the end (e.g., $2,000).</li>
      </ul>

      <h3>Method 1: Straight Line Method (Easiest)</h3>
      <p>You charge the SAME amount of depreciation every year.</p>
      <p><em>Formula:</em> (Cost - Scrap Value) / Years.</p>
      <p><em>Example:</em> ($20,000 - $2,000) / 5 years = <strong>$3,600 per year</strong>.</p>

      <h3>Method 2: Declining Balance (Advanced)</h3>
      <p>You charge MORE depreciation in the early years and LESS in later years. (Think of a new car; it loses most value in year 1).</p>
      <p><em>Formula:</em> Book Value × Percentage Rate.</p>
    `,
        "summary": [
            "Depreciation allocates the cost of an asset to expense over its life.",
            "Land is NEVER depreciated (it doesn't wear out).",
            "Straight Line Method = Constant expense.",
            "Book Value = Cost minus Accumulated Depreciation."
        ],
        "terms": [
            { "term": "Depreciation", "definition": "Process of allocating the cost of an asset over its useful life." },
            { "term": "Salvage/Scrap Value", "definition": "Expected value of the asset at the end of its life." },
            { "term": "Accumulated Depreciation", "definition": "Total depreciation charged on an asset since it was bought." },
            { "term": "Book Value", "definition": "The asset's current value in the accounting records." }
        ],
        "quiz": [
            {
                "question": "Which asset is NOT depreciated?",
                "options": [
                    "Building",
                    "Computer",
                    "Land",
                    "Vehicle"
                ],
                "answer": 2
            },
            {
                "question": "In Straight Line depreciation, the expense amount:",
                "options": [
                    "Changes every year",
                    "Stays the same every year",
                    "Depends on sales",
                    "Increases every year"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 10,
        "title": "Unit 10: Errors & Trial Balance",
        "content": `
      <h3>Finding Mistakes</h3>
      <p>We are humans. We make mistakes. Sometimes the Trial Balance doesn't balance (Debits ≠ Credits). This means there is a math error.</p>
      <p>However, sometimes the Trial Balance DOES balance, but there is still a mistake! These are the dangerous ones.</p>

      <h3>Types of Hidden Errors</h3>
      <h4>1. Error of Omission (Forgetting)</h4>
      <p>You completely forgot to record a transaction. Nothing was debited, nothing was credited. The books still balance, but they are missing data.</p>
      
      <h4>2. Error of Principle (Rules Violation)</h4>
      <p>You followed the math rules but broke the accounting rules.</p>
      <p><em>Example:</em> You paid for "Car Repairs" (Expense) but recorded it as "Car" (Asset).<br>
      Debit was correct ($100), Credit was correct ($100), but the <em>Account Name</em> was wrong.</p>

      <h4>3. Error of Commission (Wrong Name)</h4>
      <p>You debited "John Smith" instead of "John Doe". The amount is correct, but the person is wrong.</p>
    `,
        "summary": [
            "A balanced Trial Balance does not guarantee accuracy.",
            "Error of Omission: Transaction completely missing.",
            "Error of Principle: Wrong category (Asset vs Expense).",
            "These errors require 'Rectification Entries' to fix."
        ],
        "terms": [
            { "term": "Error of Omission", "definition": "Forgetting to record a transaction entirely." },
            { "term": "Error of Principle", "definition": "Recording an item in the wrong class (e.g., Asset instead of Expense)." },
            { "term": "Rectification", "definition": "The process of correcting errors in the accounting books." }
        ],
        "quiz": [
            {
                "question": "If you completely forget to record a sale, this is an:",
                "options": [
                    "Error of Commission",
                    "Error of Omission",
                    "Error of Principle",
                    "Math Error"
                ],
                "answer": 1
            },
            {
                "question": "Repairing a machine is an Expense. If you record it as an Asset, it is an:",
                "options": [
                    "Error of Principle",
                    "Error of Omission",
                    "Correct Entry",
                    "Contra Entry"
                ],
                "answer": 0
            }
        ]
    },
    {
        "id": 11,
        "title": "Unit 11: The Income Statement",
        "content": `
      <h3>The Big Question: Did we make money?</h3>
      <p>The <strong>Income Statement</strong> (or Profit & Loss Account) answers this question. It covers a specific period (e.g., "For the year ending 2023").</p>

      <h3>Structure of Income Statement/h3>
      <div style="background: var(--bg-body); padding: 1.5rem; border: 1px solid var(--border); font-family: monospace;">
        <p><strong>Step 1: Gross Profit</strong></p>
        <p>Sales Revenue</p>
        <p>- Cost of Goods Sold (COGS)</p>
        <p style="border-top: 1px solid var(--text-main);"><strong>= Gross Profit</strong> (Profit from trading only)</p>
        <br>
        <p><strong>Step 2: Net Profit</strong></p>
        <p>Gross Profit</p>
        <p>- Operating Expenses (Rent, Salary, Electricity)</p>
        <p style="border-top: 1px double var(--text-main);"><strong>= Net Profit / Net Loss</strong></p>
      </div>

      <h3>Why is it Important?</h3>
      <ul>
        <li>It tells the owner if the business is successful.</li>
        <li>It helps banks decide if they should lend money.</li>
        <li>It is used to calculate taxes.</li>
      </ul>
    `,
        "summary": [
            "Income Statement shows financial performance over a period.",
            "Revenue - Expenses = Net Income.",
            "Gross Profit = Sales - Cost of Goods Sold.",
            "Net Profit = Gross Profit - All other Expenses."
        ],
        "terms": [
            { "term": "Income Statement", "definition": "Report showing revenues, expenses, and profit/loss." },
            { "term": "Gross Profit", "definition": "Profit from selling goods before deducting operating expenses." },
            { "term": "Net Profit", "definition": "Final profit after deducting ALL expenses." },
            { "term": "Cost of Goods Sold (COGS)", "definition": "Direct cost of the inventory that was sold." }
        ],
        "quiz": [
            {
                "question": "Sales minus Cost of Goods Sold equals:",
                "options": [
                    "Net Profit",
                    "Gross Profit",
                    "Operating Expense",
                    "Total Assets"
                ],
                "answer": 1
            },
            {
                "question": "The Income Statement covers:",
                "options": [
                    "A specific point in time (Snapshot)",
                    "A period of time (Video)",
                    "Only cash transactions",
                    "Only assets"
                ],
                "answer": 1
            }
        ]
    },
    {
        "id": 12,
        "title": "Unit 12: The Balance Sheet",
        "content": `
      <h3>The Big Picture: What are we worth?</h3>
      <p>The <strong>Balance Sheet</strong> shows the financial position at a specific moment (e.g., "As of Dec 31, 2023"). It is a snapshot.</p>

      <h3>The Two Sides</h3>
      <p>It is called a balance sheet because the two sides MUST balance, based on our golden equation:</p>
      <p style="text-align:center; font-weight:bold;">Assets = Liabilities + Owner's Equity</p>

      <h4>Left Side: Assets (Resources)</h4>
      <ul>
        <li><strong>Current Assets:</strong> Cash, Accounts Receivable, Inventory.</li>
        <li><strong>Fixed Assets:</strong> Land, Building, Machines (minus Depreciation).</li>
      </ul>

      <h4>Right Side: Claims (Who owns the resources?)</h4>
      <ul>
        <li><strong>Liabilities (Outsiders):</strong> Accounts Payable, Bank Loan.</li>
        <li><strong>Equity (Owners):</strong> 
          <ul>
             <li>Capital (Investment)</li>
             <li>+ Net Profit (from Income Statement)</li>
             <li>- Drawings (Owner took money out)</li>
          </ul>
        </li>
      </ul>

      <h3>Closing Entries</h3>
      <p>At the end of the year, after making these reports, we must "clean" the books for next year. We reset Revenue, Expense, and Drawings accounts to ZERO. Their balances are moved permanently into Capital.</p>
    `,
        "summary": [
            "Balance Sheet shows Assets, Liabilities, and Equity.",
            "It represents a specific date (snapshot).",
            "Both sides must be equal.",
            "Closing Entries zero out temporary accounts (Revenue/Expense) to start fresh next year."
        ],
        "terms": [
            { "term": "Balance Sheet", "definition": "Statement showing financial position at a specific date." },
            { "term": "drawings", "definition": "Cash withdrawn by the owner for personal use." },
            { "term": "Liquidity", "definition": "How quickly an asset can be converted into cash." },
            { "term": "Closing Entries", "definition": "Entries to close temporary accounts at year-end." }
        ],
        "quiz": [
            {
                "question": "The Balance Sheet is based on which equation?",
                "options": [
                    "Revenue - Expenses = Profit",
                    "Assets = Liabilities + Equity",
                    "Debits = Credits",
                    "Cash = Bank"
                ],
                "answer": 1
            },
            {
                "question": "Which account is reset to zero at the end of the year?",
                "options": [
                    "Cash",
                    "Land",
                    "Rent Expense",
                    "Bank Loan"
                ],
                "answer": 2
            }
        ]
    }
];
