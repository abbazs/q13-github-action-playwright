# Q13: GitHub Action: Scrape Table Sums with Playwright

> **Marks:** 1.0

---

## Question

13 GitHub Action: Scrape Table Sums with Playwright (1 mark) 

### Ask AI

  - [How do I set up a GitHub Action to run Playwright tests?](https://www.perplexity.ai/search?q=How%20do%20I%20set%20up%20a%20GitHub%20Action%20to%20run%20Playwright%20tests%3F)
  - [What is the difference between Playwright and Puppeteer for browser automation?](https://www.perplexity.ai/search?q=What%20is%20the%20difference%20between%20Playwright%20and%20Puppeteer%20for%20browser%20automation%3F)
  - [How can I use Playwright to scrape data from websites in a GitHub Action?](https://www.perplexity.ai/search?q=How%20can%20I%20use%20Playwright%20to%20scrape%20data%20from%20websites%20in%20a%20GitHub%20Action%3F)
  - [What are the best practices for handling dynamic content in Playwright?](https://www.perplexity.ai/search?q=What%20are%20the%20best%20practices%20for%20handling%20dynamic%20content%20in%20Playwright%3F)
  - [How do I debug Playwright scripts running in GitHub Actions?](https://www.perplexity.ai/search?q=How%20do%20I%20debug%20Playwright%20scripts%20running%20in%20GitHub%20Actions%3F)

#### Case Study: Automated QA with Playwright and GitHub Actions

**DataDash** is a data engineering firm that automates QA for web-based reports. They want to ensure that all numbers in dynamically generated tables are correct by scraping and summing them using Playwright, running as a GitHub Action. 

Visit each link below, compute the sum of all numbers in all tables, and print the total in your GitHub Action logs: 

  - [Seed 31](https://sanand0.github.io/tdsdata/js_table/?seed=31)
  - [Seed 32](https://sanand0.github.io/tdsdata/js_table/?seed=32)
  - [Seed 33](https://sanand0.github.io/tdsdata/js_table/?seed=33)
  - [Seed 34](https://sanand0.github.io/tdsdata/js_table/?seed=34)
  - [Seed 35](https://sanand0.github.io/tdsdata/js_table/?seed=35)
  - [Seed 36](https://sanand0.github.io/tdsdata/js_table/?seed=36)
  - [Seed 37](https://sanand0.github.io/tdsdata/js_table/?seed=37)
  - [Seed 38](https://sanand0.github.io/tdsdata/js_table/?seed=38)
  - [Seed 39](https://sanand0.github.io/tdsdata/js_table/?seed=39)
  - [Seed 40](https://sanand0.github.io/tdsdata/js_table/?seed=40)

**Your Task:** Create a GitHub Action in any of your repositories that runs a Playwright script to scrape all the above pages, sum all numbers, and print the total in the logs. One of the steps in your workflow must have your email address `22f2000997@ds.study.iitm.ac.in` in the name. 

What is your repository URL and [GitHub Personal Access Token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)? Separate them with a space

Correct!

Incorrect. Try again.

Example: `https://github.com/<user>/<repo> <token>`. We'll fetch the latest GitHub Action run log, search for the answer, and check for your email in the step name. 

[Discuss](https://github.com/sanand0/tools-in-data-science-public/discussions/137) [__Ask AI](https://www.perplexity.ai/search?q=Write%20an%20ELI15%20step-by-step%20solution%20to%20this%20assignment%20question%20for%20a%20complete%20novice.%0A%0A---%0A%0A13%20GitHub%20Action%3A%20Scrape%20Table%20Sums%20with%20Playwright%20\(1%20mark\)%20%0A%0A%23%23%23%20Ask%20AI%0A%0A-%20%5BHow%20do%20I%20set%20up%20a%20GitHub%20Action%20to%20run%20Playwright%20tests%3F%5D\(https%3A%2F%2Fwww.perplexity.ai%2Fsearch%3Fq%3DHow%2520do%2520I%2520set%2520up%2520a%2520GitHub%2520Action%2520to%2520run%2520Playwright%2520tests%253F\)%0A-%20%5BWhat%20is%20the%20difference%20between%20Playwright%20and%20Puppeteer%20for%20browser%20automation%3F%5D\(https%3A%2F%2Fwww.perplexity.ai%2Fsearch%3Fq%3DWhat%2520is%2520the%2520difference%2520between%2520Playwright%2520and%2520Puppeteer%2520for%2520browser%2520automation%253F\)%0A-%20%5BHow%20can%20I%20use%20Playwright%20to%20scrape%20data%20from%20websites%20in%20a%20GitHub%20Action%3F%5D\(https%3A%2F%2Fwww.perplexity.ai%2Fsearch%3Fq%3DHow%2520can%2520I%2520use%2520Playwright%2520to%2520scrape%2520data%2520from%2520websites%2520in%2520a%2520GitHub%2520Action%253F\)%0A-%20%5BWhat%20are%20the%20best%20practices%20for%20handling%20dynamic%20content%20in%20Playwright%3F%5D\(https%3A%2F%2Fwww.perplexity.ai%2Fsearch%3Fq%3DWhat%2520are%2520the%2520best%2520practices%2520for%2520handling%2520dynamic%2520content%2520in%2520Playwright%253F\)%0A-%20%5BHow%20do%20I%20debug%20Playwright%20scripts%20running%20in%20GitHub%20Actions%3F%5D\(https%3A%2F%2Fwww.perplexity.ai%2Fsearch%3Fq%3DHow%2520do%2520I%2520debug%2520Playwright%2520scripts%2520running%2520in%2520GitHub%2520Actions%253F\)%0A%0A%23%23%23%23%20Case%20Study%3A%20Automated%20QA%20with%20Playwright%20and%20GitHub%20Actions%0A%0A**DataDash**%20is%20a%20data%20engineering%20firm%20that%20automates%20QA%20for%20web-based%20reports.%20They%20want%20to%20ensure%20that%20all%20numbers%20in%20dynamically%20generated%20tables%20are%20correct%20by%20scraping%20and%20summing%20them%20using%20Playwright%2C%20running%20as%20a%20GitHub%20Action.%20%0A%0AVisit%20each%20link%20below%2C%20compute%20the%20sum%20of%20all%20numbers%20in%20all%20tables%2C%20and%20print%20the%20total%20in%20your%20GitHub%20Action%20logs%3A%20%0A%0A-%20%5BSeed%2031%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D31\)%0A-%20%5BSeed%2032%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D32\)%0A-%20%5BSeed%2033%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D33\)%0A-%20%5BSeed%2034%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D34\)%0A-%20%5BSeed%2035%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D35\)%0A-%20%5BSeed%2036%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D36\)%0A-%20%5BSeed%2037%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D37\)%0A-%20%5BSeed%2038%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D38\)%0A-%20%5BSeed%2039%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D39\)%0A-%20%5BSeed%2040%5D\(https%3A%2F%2Fsanand0.github.io%2Ftdsdata%2Fjs%255Ftable%2F%3Fseed%3D40\)%0A%0A**Your%20Task%3A**%20Create%20a%20GitHub%20Action%20in%20any%20of%20your%20repositories%20that%20runs%20a%20Playwright%20script%20to%20scrape%20all%20the%20above%20pages%2C%20sum%20all%20numbers%2C%20and%20print%20the%20total%20in%20the%20logs.%20One%20of%20the%20steps%20in%20your%20workflow%20must%20have%20your%20email%20address%20%6022f2000997%40ds.study.iitm.ac.in%60%20in%20the%20name.%20%0A%0AWhat%20is%20your%20repository%20URL%20and%20%5BGitHub%20Personal%20Access%20Token%5D\(https%3A%2F%2Fdocs.github.com%2Fen%2Fauthentication%2Fkeeping-your-account-and-data-secure%2Fmanaging-your-personal-access-tokens\)%3F%20Separate%20them%20with%20a%20space%20%0A%0AExample%3A%20%60https%3A%2F%2Fgithub.com%2F%3Cuser%3E%2F%3Crepo%3E%20%3Ctoken%3E%60.%20We'll%20fetch%20the%20latest%20GitHub%20Action%20run%20log%2C%20search%20for%20the%20answer%2C%20and%20check%20for%20your%20email%20in%20the%20step%20name.)

---

## Useful Links
- [TDS Public Discussions](https://github.com/sanand0/tools-in-data-science-public/discussions/)
- [AI Pipe](https://aipipe.org/) — LLM API proxy used in the exam
