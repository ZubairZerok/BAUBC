# Global AI and Tech Business Developments (Sept-Nov 2026), for BAUBC social content

Research date: 30 Nov 2026. Scope: the most recent global AI/tech business stories that would make good content for a university business club in Bangladesh.

Source-quality note for the report writer: the biggest stories (Nvidia CEO saga, Nvidia Q3 numbers, Anthropic IPO) were checked against primary sources (SEC-hosted Nvidia 8-K, Nvidia investor relations release, Anthropic's own IPO-close announcement). Several smaller items come from a weekly roundup (warigonganga Substack, Nov 27) and an ETA roundup (joineta.org, Nov 16). Those roundups link to primary or major outlets (TechCrunch, CNN, Bloomberg, Google and OpenAI blogs), but I did not open every linked article myself. Those items are marked "(via roundup)". Anything before mid-2026 is marked BACKGROUND.

---

## Q1. Biggest AI model and product launches, and AI-agent business shifts (last ~3 months)

### Takeaway
The frontier labs now ship models every few weeks: OpenAI GPT-6.2 (Astra/Sol), Google Gemini 4 (Carbon/Neon), and Anthropic Claude Fable 5.2 all launched in November 2026. The bigger business shift is that agents are moving into real workflows: shopping (Meta Muse with Walmart), office suites (Copilot, Google Workspace MCP), and code review (Claude Ship). Regulators (UK CMA) and security vendors (CrowdStrike) are now reacting to agents, and benchmarks show agents still fail often.

### Cited Findings
**Model launches**
- OpenAI released GPT-6.2 Astra and GPT-6.2 Sol (reported launch Nov 17, 2026). A chat-tuned GPT-6.2 Sol rolled out in ChatGPT to Plus/Pro/Business/Enterprise on Nov 23. OpenAI's tests put it at 71.7% on image questions, against 47.4% for GPT-6 — [OpenAI ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) (via roundup: [warigonganga Substack, Nov 27](https://warigonganga.substack.com/p/ai-this-week-nov-27-2026)); launch date from [headsupai aggregator](https://headsupai.io/ai-news-and-updates/this-month), a lower-quality source.
- After OpenAI fixed a bug that had undercounted usage, ChatGPT users hit limits about 40% sooner on GPT-6.2 Astra and 25% sooner on Sol. Chat and Work are merging into one shared usage limit from Nov 25 — [BleepingComputer](https://www.bleepingcomputer.com/news/artificial-intelligence/openai-warns-gpt-62-astra-will-hit-usage-limits-40-percent-faster-because-it-fixed-a-bug/); [TechCrunch, Nov 25](https://techcrunch.com/2026/11/25/openai-says-heavy-chatgpt-users-may-hit-limits-sooner-as-it-merges-chat-and-work/) (via roundup).
- OpenAI launched GPT-6 Cyber on Nov 5, 2026. Engineers used it to develop 948 Linux exploits and find 81 high-severity zero-day flaws in Firefox — [SiliconANGLE, Nov 6](https://siliconangle.com/2026/11/06/openai-reportedly-raises-11b-in-new-funding-at-1-25t-valuation/).
- Microsoft rolled out GPT-6.2 Sol worldwide in Copilot Chat, Word, Excel and PowerPoint, and GPT-6.2 Astra in Copilot Cowork/Studio (Nov 20) — [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-2-sol-and-gpt-6-2-astra-in-microsoft-copilot/4574229) (via roundup).
- Anthropic released Claude Fable 5.2 (Nov 9), aimed at complex coding, research and analysis. Reported output is up to 30% faster than 5.1, priced at $8 per million input tokens and $40 per million output tokens — [SD Times](https://sdtimes.com/?p=61724) (via [ETA roundup](https://joineta.org/blog/ai-news-roundup-november-2026)).
- Google made Gemini 4 Carbon, its strongest model, available Nov 10 after a two-week preview for cybersecurity defenders — [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) (via ETA roundup). Gemini 4 Neon launched Nov 18 at $3 per million input tokens and $15 per million output tokens — [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) (via roundup).

**Agent and business shifts**
- **Agentic commerce, Black Friday:** Walmart partnered with Meta so shoppers can use Meta's AI agent "Muse" to find and cart Black Friday deals, with spending limits and an approval step. Muse also runs inside Instagram messages in five countries — [TechCrunch, Nov 24](https://techcrunch.com/2026/11/24/walmart-teams-up-with-meta-to-bring-black-friday-deals-to-ai-agent-muse/) (via roundup).
- **Regulation of agents:** The UK CMA said on Nov 24 that consumer law applies to AI agents. Meta changed Muse's terms for its UK launch after regulator concerns — [CMA blog](https://competitionandmarkets.blog.gov.uk/2026/11/24/cma-statement-on-uk-launch-of-meta-muse/) (via roundup).
- **Agents in enterprise software:** Google made Workspace MCP servers and the Workspace CLI generally available (Nov 24). From Feb 1, 2027, AI agents must access Workspace through this route, and higher usage tiers are billed from Apr 1, 2027 — [Google Workspace Updates](http://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) (via roundup).
- Anthropic launched "Claude Ship" (Nov 23), with agents that review pull requests and handle approvals; Code Review is generally available. It also put computer use in beta for Team/Enterprise (Nov 20) — [Claude](https://claude.com/resources/articles/introducing-claude-ship); [Claude release notes](https://support.claude.com/en/articles/12138966-release-notes) (via roundup).
- **Agent security as a business:** CrowdStrike agreed to acquire Fiddler AI (AI agent observability) and Dreadnode (AI security testing), in deals reported at about $495M combined. It also added an "AI Kill Switch" for misbehaving agents — [SiliconANGLE](https://siliconangle.com/?p=852922) (via ETA roundup).
- **Reality check:** In the ShellBench test, top models from OpenAI, Anthropic and Meta failed more than one-third of everyday assistant tasks, and 15.7% of attempts broke at least one safety rule — [TechCrunch, Nov 24](https://techcrunch.com/2026/11/24/even-the-best-ai-agents-struggle-with-everyday-life/) (via roundup).
- **Agent-platform funding:** LangChain raised $300M at a $3B valuation — [AI Agents Directory](https://aiagentsdirectory.com/news/ai-agents-news-brief-november-15-2026) (via ETA roundup; lower-quality source).

### Inferences
- Model names and versions change so fast that "which model is best" posts go stale within weeks. The more durable business story is pricing (dollars per million tokens), usage limits, and distribution (Copilot, Workspace, Instagram).
- Agents are now hitting consumer-protection law and security budgets. That is a good sign they are becoming a real commercial channel, and it opens new career niches such as AI governance and agent security.

### Gaps
- I found no reliable Sept-Nov 2026 coverage of DeepSeek model launches, Meta's own frontier model releases, or xAI models (xAI is now part of SpaceX; see Q2).
- The exact GPT-6.2 launch date (Nov 17) comes only from an aggregator. The OpenAI release notes confirm the Nov 23 ChatGPT rollout.

---

## Q2. Big-tech business moves: valuations, IPOs, acquisitions, layoffs, earnings, AI capex, chips

### Takeaway
Late 2026 brought record capital-markets events. Anthropic's ~$93.5B IPO (Nov 19) is bigger than SpaceX's record $75B IPO from June. OpenAI is raising at a reported $1.25T valuation. Nvidia's revenue doubled year over year to $115.8B, and its CEO resigned and was reinstated within 11 days. Alphabet lost a record ~$500B in one day because AI search earns less from ads. Big Tech AI capex is around $725B for 2026, and tech layoffs passed 200,000.

### Cited Findings
**Nvidia: earnings and CEO saga**
- Q3 FY2027 (quarter ended Oct 25, 2026; reported Nov 17): revenue $115.8B, up 103% year over year. Data Center revenue was $107.6B, up 110%. GAAP gross margin was 74.8%, non-GAAP EPS was $2.68 (consensus ~$2.49), and $28.1B went back to shareholders. Q4 guidance is $130.0B ±3% (Q4 has an extra week) and assumes no China data-center compute revenue — [Nvidia IR press release](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/); EPS consensus from [Shacknews](https://www.shacknews.com/article/151384/nvidia-nvda-q3-2027-earnings-results).
- BACKGROUND for comparison: in the year-earlier quarter (Q3 FY2026, reported Nov 2025), Nvidia's revenue was $57.0B — [Nvidia IR](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2026/).
- Jensen Huang resigned as President, CEO and director on Nov 12, 2026, after disclosure of "personal behavior inconsistent with the company's code of conduct." The Washington Post reported an affair with an alleged Chinese spy. CFO Colette Kress became interim CEO — [Nvidia SEC filing](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm); [Washington Post](https://www.washingtonpost.com/technology/2026/11/12/nvidia-board-weighs-jensen-huangs-future-after-affair-with-allege-chinese-spy/).
- On Nov 17, board chair Harvey Jones said the board "does not intend to reinstate Jensen as CEO" — [WUSF/NPR](https://www.wusf.org/2026-11-17/nvidia-board-says-it-does-not-intend-to-reinstate-jensen-huang-as-ceo). On Nov 23 the board unanimously reinstated him, citing "input from senior levels of the United States government" and concluding there was no national-security risk. An independent investigation continues — [Nvidia 8-K, Nov 23](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm). Shares reportedly rose about 30% — [CNN](https://www.cnn.com/2026/11/23/business/live-news/jensen-huang-reinstated-as-ceo-of-nvidia) (via roundup; I did not verify the 30% figure myself).
- On Nov 26, per the FT via Reuters, Nvidia told Dell and Supermicro to pause shipping servers with its chips to Malaysia, Singapore, Thailand and Indonesia after new US export rules — [Reuters via US News](https://www.usnews.com/news/top-news/articles/2026-11-26/nvidia-halts-server-shipments-to-four-southeast-asian-countries-ft-reports) (via roundup).

**Anthropic IPO (record)**
- Anthropic priced its IPO at $83.00 per share. The SEC declared the registration effective Nov 18, and trading began Nov 19, 2026 on Nasdaq under the ticker "ANT." It sold 1.127B Class A shares for about $93.5B gross proceeds (~$91.6B to Anthropic). A concurrent ~$26.0B private placement went to AMD, Broadcom, Google, Micron, Microsoft, Nvidia and TSMC Partners, for ~$119.5B combined. Goldman Sachs and Morgan Stanley led the deal — [Anthropic, Nov 20](https://www.anthropic.com/news/ipo-close).
- BACKGROUND: Anthropic's Series H in May 2026 valued it at $965B post-money — [Anthropic](https://www.anthropic.com/news/ipo-close) (linked article). Its filings showed $33.24B revenue in the first nine months of 2026 — [The AI World](https://theaiworld.org/news/anthropics-ipo-filing-what-its-sec-documents-reveal-about-the-companys-public-market-plans) (secondary). Q3 revenue was reportedly up 1,127% year over year — [SiliconANGLE](https://siliconangle.com/2026/11/06/openai-reportedly-raises-11b-in-new-funding-at-1-25t-valuation/).
- After the IPO, shares opened near $111.50 on day one, fell below the $83 offer price on Nov 24, then rose ~11% on Nov 27 to close at $91.88 — [TechCrunch, Nov 24](https://techcrunch.com/2026/11/24/anthropic-shares-fall-below-ipo-price-a-worrying-sign-for-ai-startups/); [Bloomberg, Nov 27](https://www.bloomberg.com/news/articles/2026-11-27/anthropic-shares-jump-after-volatile-first-week-since-record-ipo) (via roundup).
- Conflict: the ETA roundup reported an earlier $70-78 price range, citing CNBC via [Finextra](https://www.finextra.com/blogposting/33468/anthropic-ipo-date-price-range-and-valuation-what-polymarket-expects-for-ant). The final $83 price came in above that range.

**OpenAI**
- On Nov 6, 2026, Bloomberg reported that OpenAI raised $11B in the first close of a round that could reach ~$20B, at a $1.25T valuation. The FT reported $50B in annualized revenue, up 77% year over year, with enterprise sales more than doubling. The IPO is planned for 2027, and OpenAI has more than $665B in chip and data-center commitments (The Information, July) — [SiliconANGLE](https://siliconangle.com/2026/11/06/openai-reportedly-raises-11b-in-new-funding-at-1-25t-valuation/).
- BACKGROUND: OpenAI's March 2026 round raised $122B at an $852B post-money valuation, the largest private round ever — [Quartz](https://qz.com/openai-ipo-confidential-filing-goldman-sachs-morgan-stanley-052026); [SiliconANGLE](https://siliconangle.com/2026/11/06/openai-reportedly-raises-11b-in-new-funding-at-1-25t-valuation/).
- On Nov 27, OpenAI countersued Apple in federal court in San Jose, alleging Apple pressured suppliers not to work with OpenAI. Apple's trade-secrets suit against OpenAI was filed in July — [CNN](https://www.cnn.com/2026/11/27/tech/openai-apple-countersuit) (via roundup).

**Alphabet: AI cannibalizing search**
- On Oct 29, 2026, the day after its Q3 report, Alphabet shares fell about 12-13% (as much as 15.8% intraday), erasing more than $500B in market value, a record one-day loss for the company. Google's CBO Philipp Schindler cited "lower monetization we were seeing in AI Mode." Search revenue growth slowed to 12% from 19% at the start of the year, and total revenue was $127.6B, slightly below forecasts — [The Next Web](https://thenextweb.com/news/alphabet-shares-fall-google-ai-mode-search-ads); [NBC](https://www.nbcphiladelphia.com/news/national-international/alphabet-google-stock-ai-advertising/4487805/); [9to5Google](https://9to5google.com/2026/10/29/google-stock-drop-ai-mode-ad-expansion/); [PC Gamer](https://www.pcgamer.com/software/ai/we-feel-very-good-about-our-trajectory-here-says-google-as-its-stock-tanks-by-usd500-billion/).
- Google is scaling ads in AI Mode in Australia, Canada, India, Kenya, Malaysia, New Zealand, Nigeria, Pakistan, the Philippines and Singapore, with Brazil, Mexico and the UK next in Q4 2026 — [9to5Google](https://9to5google.com/2026/10/29/google-stock-drop-ai-mode-ad-expansion/). Bangladesh is not on the list.

**AI capex**
- Big Tech's combined 2026 capex is ~$725B, up 77% from 2025's record ~$410B (FT compilation) — [Tom's Hardware](https://www.tomshardware.com/tech-industry/big-tech/big-techs-ai-spending-plans-reach-725-billion); [Yahoo Finance](https://finance.yahoo.com/markets/article/magnificent-7-earnings-rush-reveals-ai-spending-surge-with-hyperscaler-capex-set-to-reach-725-billion-in-2026-224901707.html).
- October earnings: Microsoft's fiscal Q1 capex was $45.2B, below the >$50B expected because of delayed third-party capacity; it guided to above $50B next quarter. Amazon kept its $220B full-year capex guidance. Meta's shares fell ~7% after earnings — [tech-insider.org](https://tech-insider.org/big-tech-earnings-ai-boom-test-1-7-trillion-backlog-600-billion-spend-2026/) (secondary; verify against company releases). Alphabet reportedly posted only its second negative-cash-flow quarter since its 2004 IPO — [PC Gamer](https://www.pcgamer.com/software/ai/we-feel-very-good-about-our-trajectory-here-says-google-as-its-stock-tanks-by-usd500-billion/).

**Acquisitions and funding**
- Amazon will pay $7.5B for Decart's technology, which helps AI run on different chips, ahead of selling its own Trainium chips (Nov 23, per Bloomberg) — [TechCrunch](https://techcrunch.com/2026/11/23/amazon-snaps-up-decarts-ai-optimization-tech-for-7-5b-as-it-prepares-to-sell-trainium-chips/) (via roundup).
- Shield AI agreed to buy radar maker Echodyne for $5.3B, backed by a $1B Series H. Inference startup fal reportedly raised $1.3B at a $16B valuation — [FourWeekMBA citing Bloomberg](https://fourweekmba.com/ai-rounds-of-100m-raised-3-32b-in-a-week-infra-took-42/) (secondary).
- In Character.AI's bankruptcy, 42 US state attorneys general are trying to stop an auction (set for Dec 1) of user chats from 21M+ accounts, 2.1M of them minors — [TechCrunch, Nov 25](https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/) (via roundup).

**Layoffs**
- 2026 tech layoffs reached 206,817 across 712 events as of Nov 13 (TrueUp), close to 2025's ~211,000. Challenger, Gray & Christmas reportedly found AI was the top stated reason for US job cuts through October. Oracle's ~25,254 cuts are the largest AI-linked case — [Latin Times](https://www.latintimes.com/ai-cited-us-tech-layoffs-2026-601307); [comparethecloud](https://www.comparethecloud.net/news/ai-drove-more-than-half-of-2026s-tech-layoffs-as-oracle-amazon-and-meta-lead-a-90000-job-wave); [TechRepublic](https://www.techrepublic.com/article/news-tech-layoffs-2026-companies-cutting-jobs/) (tracker totals differ by source).
- Microsoft declared an internal "Code Red" after a nearly 24-hour Microsoft 365 outage on Nov 12-13, per memos reviewed by Reuters — [SiliconANGLE](https://siliconangle.com/2026/11/24/microsoft-declares-internal-code-red-after-nearly-24-hour-microsoft-365-outage) (via roundup).

**SpaceX/xAI (BACKGROUND, mid-2026)**
- SpaceX merged with xAI (all-stock, Feb 2026) and raised a then-record $75B in its June 2026 IPO. SPCX closed day one at $161, up 19% — [NPR, Jun 11](https://www.npr.org/2026/06/11/nx-s1-5853199/spacex-ipo-price-elon-musk); [CNBC, Jun 12](https://www.cnbc.com/2026/06/12/spacex-ipo-spcx-live-updates.html); [Yahoo Finance](https://finance.yahoo.com/news/elon-musk-confirms-spacex-merger-with-xai-ahead-of-ipo-220616795.html).

### Inferences
- Anthropic's ~$93.5B raise is larger than SpaceX's $75B, which supports the "biggest IPO ever" framing used by roundups. I found no single major outlet stating the ranking explicitly in my fetches.
- The Alphabet drop shows that AI can cannibalize an incumbent's most profitable product. It is a textbook "innovator's dilemma" case study for business students.
- The capex numbers show hyperscalers converting cash into GPUs. Nvidia's 74.8% gross margin shows who captures that spending.

### Gaps
- Anthropic's market capitalization at the IPO price is not stated in its announcement, and I found no verified figure.
- Meta and Amazon Q3 2026 capex and revenue figures come from secondary sources, not the companies' own releases.
- I could not independently confirm the CNN "shares up ~30%" figure for Nvidia's reinstatement day.
- I found no reliable data on DeepSeek's 2026 funding or IPO beyond a podcast transcript mention of a "possible 2027 debut."

---

## Q3. Emerging tech trends with concrete data (agentic commerce, AI and jobs, robotics, quantum, space, EVs)

### Takeaway
The trends with hard data right now are AI and jobs (AI is the top stated layoff reason, yet firms mostly use AI to do more rather than cut staff), agentic commerce (Meta Muse with Walmart), and humanoid robots (Tesla Optimus early production, BYD and Samsung entering). Quantum pure-plays crashed 41-65% over the past year despite the hype. Space was mid-2026 news (SpaceX IPO).

### Cited Findings
- **AI and jobs:** Anthropic interviewed 66 people at 58 US companies using AI. About two-thirds are hiring less because of AI, but only two cut a job outright, and most value came from doing more work, not cutting costs (Nov 23) — [Anthropic research](https://www.anthropic.com/research/working-with-ai) (via roundup).
- In a Resume Now survey of 1,020 employed US adults, 44% feel overwhelmed by pressure to learn and use AI, and 60% say AI isn't expected in their job or there are no clear expectations — [PR Newswire](https://www.prnewswire.com/news-releases/the-ai-whelmed-worker-44-feel-overwhelmed-by-the-pressure-to-learn-and-use-ai-at-work-302948516.html) (via roundup; vendor survey).
- The UK National Cyber Security Centre says AI-driven cyberattacks have risen since September 2026 — [TechCrunch, Nov 24](https://techcrunch.com/2026/11/24/uk-warns-ai-driven-cyberattacks-are-exposing-years-of-weak-security/) (via roundup).
- **Agentic commerce:** see Q1 (Walmart x Meta Muse on Black Friday; UK CMA statement). Google AI Mode's "Personal Intelligence" can now read Google Wallet for personalized answers but cannot move money (Nov 23) — [Google blog](https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/) (via roundup).
- **Robotics:** Musk said on Tesla's Q3 2026 call that early Optimus production has started at Fremont, with customer deliveries expected late next year. Tesla's next-generation AI5 chip will go to Optimus, while cars stay on AI4 — [eletric-vehicles.com](https://eletric-vehicles.com/tesla/tesla-cars-to-stay-on-ai4-chip-as-ai5-goes-to-optimus-musk-says/). BYD planned to debut its first humanoid robot in August 2026 and denied reports of 20,000 planned units — [SCMP](https://www.scmp.com/business/china-business/article/3362362/byd-debut-first-humanoid-robots-august-rivalry-tesla-intensifies). Samsung will unveil a humanoid prototype at CES 2027 — [Benzinga, Nov 2026](https://www.benzinga.com/markets/tech/26/11/63689821/samsung-humanoid-robot-ces-debut-robotics-market).
- **Quantum:** The four pure-play quantum stocks fell 41.05%-64.54% in the year to Nov 10, 2026 — [24/7 Wall St, Nov 10](https://247wallst.com/investing/2026/11/10/quantum-computings-next-winners-may-not-be-quantum-stocks/). BACKGROUND: the S&P Kensho quantum index was up 69.3% year to date at end of May 2026 — [WTOP](https://wtop.com/news/2026/05/8-best-quantum-computing-stocks-to-buy-in-2026-4/).
- **Space:** see Q2 background (SpaceX $75B IPO in June 2026, xAI merger).

### Inferences
- The Anthropic study plus the layoff tracker support a nuanced message: AI is mostly slowing hiring, not eliminating existing jobs. Entry-level hiring is where students feel it.
- The quantum boom-to-bust over 2026 is a strong hype-cycle lesson.

### Gaps
- EVs: I found no reliable Sept-Nov 2026 data on BYD or Tesla sales or deliveries in this search pass. That needs a separate search.
- I found no confirmed November 2026 quantum breakthrough. One TipRanks article that appeared to be recent is likely from 2025.
- I found no verified count of Optimus units deployed. One aggregator's ">1,000 at Giga Texas" claim is unverified.

---

## Q4. Stories with surprising, counter-intuitive or numbers-driven hooks (ranked shortlist for reels/posts)

### Takeaway
The best 10-15 hooks combine one big number with a twist. Each item below has a "why a business student should care" line.

### Cited Findings
1. **"Fired on the 12th, rehired on the 23rd."** Nvidia's CEO of 30+ years resigned on Nov 12, the board said on Nov 17 it would not reinstate him, then it reinstated him on Nov 23 after input from the US government — [Nvidia 8-K](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm); [WUSF/NPR](https://www.wusf.org/2026-11-17/nvidia-board-says-it-does-not-intend-to-reinstate-jensen-huang-as-ceo). *Why care:* a live case study in corporate governance, key-person risk, and government influence over "national champion" companies.
2. **"$115.8B in one quarter, double last year."** Nvidia's revenue was up 103%, with 74.8% gross margins, and it guides to $130B next quarter — [Nvidia IR](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/). *Why care:* in a gold rush, the "picks and shovels" seller wins. That is useful for thinking about value-chain position.
3. **"Biggest IPO ever, then below its price within days."** Anthropic raised ~$93.5B at $83 a share (vs SpaceX's $75B in June), opened at ~$111.50, fell below $83 on Nov 24, then closed at $91.88 on Nov 27 — [Anthropic](https://www.anthropic.com/news/ipo-close); [TechCrunch](https://techcrunch.com/2026/11/24/anthropic-shares-fall-below-ipo-price-a-worrying-sign-for-ai-startups/); [Bloomberg](https://www.bloomberg.com/news/articles/2026-11-27/anthropic-shares-jump-after-volatile-first-week-since-record-ipo). *Why care:* teaches IPO pricing, first-day pops, and why a record deal doesn't guarantee investor returns.
4. **"Google lost $500B because its AI works too well."** AI Mode queries grew, but each one earns less from ads, so search growth slowed from 19% to 12% — [The Next Web](https://thenextweb.com/news/alphabet-shares-fall-google-ai-mode-search-ads). *Why care:* a textbook case of cannibalization and the innovator's dilemma. Ads in AI Mode are rolling out in Pakistan and India, but not Bangladesh — [9to5Google](https://9to5google.com/2026/10/29/google-stock-drop-ai-mode-ad-expansion/).
5. **"$1.25 trillion for a company that's not public yet."** OpenAI's reported valuation, with $50B in annualized revenue and an IPO planned for 2027 — [SiliconANGLE](https://siliconangle.com/2026/11/06/openai-reportedly-raises-11b-in-new-funding-at-1-25t-valuation/). *Why care:* shows private markets now price companies above most listed firms. Students can compare valuation multiples to revenue.
6. **"$725B: what Big Tech spends on AI this year."** Up 77% in one year — [Tom's Hardware](https://www.tomshardware.com/tech-industry/big-tech/big-techs-ai-spending-plans-reach-725-billion). *Why care:* capex vs. free cash flow, and whether it's a bubble ([Wikipedia: AI bubble](https://en.wikipedia.org/wiki/AI_bubble) is useful background).
7. **"AI is the #1 reason for US layoffs, but only 2 of 58 firms cut jobs because of it."** 206,817 tech layoffs so far in 2026 — [Latin Times](https://www.latintimes.com/ai-cited-us-tech-layoffs-2026-601307); Anthropic study — [Anthropic](https://www.anthropic.com/research/working-with-ai). *Why care:* the real effect is less hiring, especially at entry level, which matters for graduates.
8. **"Your next Black Friday cart was filled by an AI agent."** Walmart x Meta Muse — [TechCrunch](https://techcrunch.com/2026/11/24/walmart-teams-up-with-meta-to-bring-black-friday-deals-to-ai-agent-muse/). *Why care:* when an agent does the shopping, marketing to an algorithm replaces marketing to a human. That is relevant for e-commerce in Bangladesh.
9. **"The world's best AI agents fail 1 in 3 everyday tasks."** ShellBench results, with 15.7% of attempts breaking a safety rule — [TechCrunch](https://techcrunch.com/2026/11/24/even-the-best-ai-agents-struggle-with-everyday-life/). *Why care:* a counterweight to the hype. Human oversight and AI-governance skills stay valuable.
10. **"Nvidia pauses servers to four Southeast Asian countries."** Malaysia, Singapore, Thailand and Indonesia, after new US export rules — [Reuters via US News](https://www.usnews.com/news/top-news/articles/2026-11-26/nvidia-halts-server-shipments-to-four-southeast-asian-countries-ft-reports). *Why care:* geopolitics now shapes where data centers can be built in our own region, including South and Southeast Asian investment plans.
11. **"Amazon pays $7.5B so AI can run on non-Nvidia chips."** Decart deal — [TechCrunch](https://techcrunch.com/2026/11/23/amazon-snaps-up-decarts-ai-optimization-tech-for-7-5b-as-it-prepares-to-sell-trainium-chips/). *Why care:* a strategy lesson in reducing supplier dependence.
12. **"OpenAI sues Apple back."** A countersuit alleging Apple pressured suppliers to shun OpenAI (Nov 27) — [CNN](https://www.cnn.com/2026/11/27/tech/openai-apple-countersuit). *Why care:* supply-chain power and partner-turned-rival dynamics.
13. **"Quantum stocks: up 69% in May, down up to 65% by November."** — [24/7 Wall St](https://247wallst.com/investing/2026/11/10/quantum-computings-next-winners-may-not-be-quantum-stocks/); [WTOP](https://wtop.com/news/2026/05/8-best-quantum-computing-stocks-to-buy-in-2026-4/). Note that the two figures measure different things (a one-year decline vs. a year-to-date index gain), so phrase the post carefully. *Why care:* how hype cycles and speculative investing work.
14. **"AI as a hacker: 81 zero-days in Firefox."** OpenAI GPT-6 Cyber — [SiliconANGLE](https://siliconangle.com/2026/11/06/openai-reportedly-raises-11b-in-new-funding-at-1-25t-valuation/). Paired with CrowdStrike's ~$495M agent-security deals — [SiliconANGLE](https://siliconangle.com/?p=852922). *Why care:* cybersecurity is one of the fastest-growing AI business segments.
15. **"Chat app turned price war: $3 vs $8 per million tokens."** Gemini 4 Neon vs. Claude Fable 5.2 input pricing — [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/); [SD Times](https://sdtimes.com/?p=61724). Note these are different model tiers, so it is not a like-for-like comparison. *Why care:* pricing strategy and the commoditization of AI.

### Inferences
- The strongest reel hooks are items 1, 3 and 4. They pair a huge number with a reversal, which makes them story-driven and easy to explain in under 60 seconds.
- For a Bangladeshi audience, items 4 (AI Mode ads in Pakistan and India, not Bangladesh), 8 (agentic e-commerce) and 10 (Southeast Asia chip restrictions) give the most local relevance.

### Gaps
- No item here has a direct Bangladesh-specific data point. The local angle is inferred.
- Some "via roundup" items should be spot-checked against their linked primary articles before posting, especially stock-move percentages.
