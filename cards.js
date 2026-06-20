const cards = [
  // BATCH 1 — Creation of L-C Relationship & Duty of Loyalty / COI
  {
    id: 1,
    topic: "Creation of Attorney-Client Relationship",
    front: "A person consults a lawyer about possibly hiring them, but no agreement is reached. Does the lawyer owe this person any duties?",
    back: "Yes. A <strong>prospective client</strong> is owed the <strong>duty of confidentiality</strong> and the <strong>duty to avoid conflicts of interest</strong> — even without a formal agreement."
  },
  {
    id: 2,
    topic: "Creation of Attorney-Client Relationship",
    front: "A client claims she believed an attorney-client relationship existed, even though the lawyer never formally agreed to represent her. Is there a relationship?",
    back: "Possibly yes. The relationship is based on the <strong>client's reasonable perception</strong> that a relationship was formed — a formal agreement is NOT required."
  },
  {
    id: 3,
    topic: "Duty of Loyalty — COI General Rule",
    front: "What is the general rule for concurrent conflicts of interest, and what are the two ways one arises?",
    back: "A lawyer may NOT represent a client if: (1) the representation is <strong>directly adverse</strong> to another client, OR (2) there is a <strong>significant risk</strong> the representation will be <strong>materially limited</strong> by responsibilities to another client, former client, or the lawyer's own interests."
  },
  {
    id: 4,
    topic: "Duty of Loyalty — COI Exception",
    front: "A concurrent conflict exists. Under what four conditions may the lawyer proceed anyway?",
    back: "The lawyer may proceed if: (1) lawyer <strong>reasonably believes</strong> they can competently represent each client; (2) representation is <strong>not prohibited by law</strong>; (3) the matter does <strong>not involve claims by one client against the other</strong> in the same proceeding; AND (4) <strong>each affected client gives informed consent, confirmed in writing</strong> (ABA) / <strong>informed written consent</strong> (CA)."
  },
  {
    id: 5,
    topic: "Duty of Loyalty — COI ABA vs. CA",
    front: "What is the key ABA vs. CA distinction on the COI consent requirement?",
    back: "<strong>ABA:</strong> informed consent, confirmed in writing (oral consent + written follow-up is okay).<br><strong>CA:</strong> informed written consent (must be in writing from the start). CA is stricter. Also, CA does NOT require the lawyer to reasonably believe they can competently represent each client — that element is ABA only."
  },
  {
    id: 6,
    topic: "Duty of Loyalty — COI / No Aggregate Settlements",
    front: "Lawyer represents two co-defendants. One wants to settle; the other refuses. What rule is triggered and what must happen?",
    back: "<strong>Concurrent COI</strong> — the clients' interests are now directly adverse. Lawyer likely must <strong>withdraw</strong> from representing at least one (or both) unless each gives informed written consent. Also implicated: <strong>no aggregate settlement</strong> rule — a lawyer cannot settle for multiple clients without each giving informed consent to the aggregate deal."
  },
  {
    id: 7,
    topic: "Duty of Loyalty — Corporate Client / Prospective Client Trap",
    front: "Lawyer represents a corporation. A corporate employee separately approaches the lawyer for advice. Who is the client, and what duties arise?",
    back: "The lawyer represents the <strong>organization only</strong>, not the individual employee. The lawyer must act in the <strong>best interest of the organization</strong>. If the employee's interests conflict with the organization's, the lawyer must clarify who they represent. This also triggers <strong>prospective client duties</strong> (confidentiality) if the employee reasonably believed they were consulting the lawyer personally."
  },
  {
    id: 8,
    topic: "Duty of Loyalty — Organization as Client, ABA vs. CA",
    front: "A corporate employee is engaging in misconduct that could harm the company. What must the lawyer do under ABA? Under CA?",
    back: "Both: Lawyer must act in the best interest of the org and <strong>report up the chain</strong> to higher authority (up to the board).<br><strong>ABA only:</strong> if internal remedies fail, lawyer MAY <strong>disclose outside</strong> the organization to prevent substantial harm.<br><strong>CA only:</strong> lawyer may NOT disclose outside — must instead <strong>withdraw</strong>. CA never authorizes outside disclosure (except death/SBH under confidentiality rules)."
  },
  {
    id: 9,
    topic: "Duty of Loyalty — Imputed Disqualification",
    front: "When does a conflict for one lawyer get imputed to the whole firm, and what are the exceptions?",
    back: "A conflict for one lawyer is generally <strong>imputed to the entire firm</strong>. Exceptions: (1) conflict is based on the lawyer's <strong>personal interest</strong> and poses no significant risk to other clients; (2) conflict involves a <strong>former client at a prior firm</strong> AND the lawyer is timely screened, former client gets written notice, and (ABA only) certifications of compliance are provided; (3) conflict based on <strong>sexual relationship</strong> with a client (CA). Client can waive with informed written consent."
  },
  {
    id: 10,
    topic: "Duty of Loyalty — Lawyer Leaves Firm",
    front: "Lawyer leaves Firm A (where they represented Client X) and joins Firm B. Can Firm B represent someone with interests adverse to Client X?",
    back: "Firm B <strong>may</strong> represent the adverse party UNLESS: (1) the matter is the <strong>same or substantially related</strong>, AND (2) a remaining Firm B lawyer has <strong>material confidential information</strong> about Client X. If both are met, Firm B is conflicted — unless Client X gives <strong>informed written consent</strong> (CA) / informed consent confirmed in writing (ABA)."
  },

  // BATCH 2 — Duty of Confidentiality & Attorney-Client Privilege
  {
    id: 11,
    topic: "Duty of Confidentiality vs. Attorney-Client Privilege",
    front: "What is the difference between the duty of confidentiality and attorney-client privilege?",
    back: "<strong>Duty of confidentiality</strong> = an <em>ethical</em> rule. Prohibits a lawyer from disclosing ANY information related to representation, regardless of source, absent consent. Applies always.<br><strong>Attorney-client privilege</strong> = an <em>evidentiary</em> rule. Protects confidential communications made by the client for the purpose of legal representation, only in judicial proceedings where someone is trying to compel testimony. Privilege is narrower; confidentiality is broader."
  },
  {
    id: 12,
    topic: "Duty of Confidentiality — ABA Exceptions",
    front: "Under ABA, when MAY a lawyer reveal confidential information? (List the exceptions.)",
    back: "A lawyer may reveal when: (1) <strong>Client gives informed consent</strong>; (2) <strong>Authorized impliedly</strong> to carry out representation; (3) <strong>Death or SBH</strong> — reasonably necessary to prevent; (4) <strong>Crime/fraud causing substantial financial injury</strong> — to prevent, mitigate, or rectify (when client used lawyer's services); (5) <strong>Ethics advice</strong> — to secure legal advice about compliance; (6) <strong>Self-defense</strong> — establish claim or defense in controversy with client; (7) <strong>Imposed by law or court order</strong>.<br><em>Mnemonic: Cats And Dogs Can Cuddle And Dream Constantly</em>"
  },
  {
    id: 13,
    topic: "Duty of Confidentiality — ABA vs. CA",
    front: "How is California's duty of confidentiality STRICTER than ABA? Give the two biggest differences.",
    back: "(1) <strong>Crime/fraud exception:</strong> ABA allows disclosure to prevent/mitigate/rectify crime or fraud causing financial harm. <strong>CA does NOT</strong> — CA only allows disclosure to prevent death or substantial bodily harm.<br>(2) <strong>Procedure before disclosing (CA only):</strong> Before revealing to prevent death/SBH, lawyer MUST first try to <strong>dissuade the client</strong> AND <strong>inform the client</strong> of intent to reveal. CA disclosure is permissive (may), not mandatory."
  },
  {
    id: 14,
    topic: "Duty of Confidentiality — ABA vs. CA Financial Harm Trap",
    front: "A lawyer's client plans to defraud investors of $2 million. No one will be physically harmed. Under ABA, may the lawyer disclose? Under CA?",
    back: "<strong>ABA:</strong> Yes — lawyer MAY disclose to prevent, mitigate, or rectify a crime/fraud likely to cause substantial financial injury, when client used lawyer's services.<br><strong>CA:</strong> No — CA does not permit disclosure for financial harm alone. CA only permits disclosure to prevent death or substantial bodily harm. Lawyer's only option under CA may be withdrawal."
  },
  {
    id: 15,
    topic: "Attorney-Client Privilege — Elements",
    front: "When does the attorney-client privilege apply, and who holds it?",
    back: "Privilege applies when: (1) communication was <strong>intended to be confidential</strong>; (2) made for the <strong>purpose of facilitating legal services</strong>; (3) between <strong>attorney and client</strong> (individual or corporation). The <strong>client holds the privilege</strong> (not the lawyer), and only the client can waive it. The lawyer may assert it on the client's behalf."
  },
  {
    id: 16,
    topic: "Attorney-Client Privilege — Duration, ABA vs. CA",
    front: "Does the attorney-client privilege survive the client's death?",
    back: "<strong>General rule (FRE/ABA):</strong> Yes — privilege survives death. Exception: will contests.<br><strong>California (CEC):</strong> Privilege terminates when the deceased client's <strong>estate is fully settled and the personal representative is discharged</strong>.<br>Key trap: under CA, the privilege does NOT last forever after death — it ends when the estate closes."
  },
  {
    id: 17,
    topic: "Attorney-Client Privilege — Third Party Waiver",
    front: "A third party is present during a client's conversation with their lawyer. Is the communication still privileged?",
    back: "Generally <strong>no</strong> — presence of a third party may <strong>waive</strong> the privilege because the communication was not intended to be confidential.<br><strong>Exception:</strong> if the third party's presence was <strong>necessary</strong> (e.g., a translator, a parent of a minor client), the privilege is not waived."
  },
  {
    id: 18,
    topic: "Attorney-Client Privilege — Exceptions",
    front: "What are the exceptions to attorney-client privilege — when does it NOT apply?",
    back: "Privilege does NOT apply when: (1) communication was made to enable or aid <strong>commission of a crime or fraud</strong>; (2) communication relates to a <strong>dispute between lawyer and client</strong> (e.g., fee dispute or malpractice); (3) <strong>two or more parties</strong> consulted the same lawyer on a common interest matter and the communication is offered by one against the other.<br><strong>CA only:</strong> lawyer reasonably believes disclosure is necessary to prevent a criminal act likely to result in death or SBH."
  },
  {
    id: 19,
    topic: "Work Product Doctrine — CA vs. General Rule",
    front: "What is the work product doctrine and how does California treat it differently?",
    back: "Work product doctrine = a rule of <strong>civil procedure</strong> protecting material prepared by or for a lawyer <strong>in anticipation of litigation</strong>.<br>General rule: qualified protection (can be overcome by showing substantial need).<br><strong>CA gives absolute protection</strong> to attorney's mental impressions, conclusions, opinions, and legal theories — <strong>never discoverable</strong> under any circumstances. Other work product (e.g., investigator notes) gets only qualified protection."
  },
  {
    id: 20,
    topic: "Duty of Confidentiality — Prospective Clients",
    front: "A duty of confidentiality attaches to prospective clients. Under what circumstances is a communication with a prospective client NOT protected?",
    back: "Communication is NOT protected if made: (1) by a person who consulted the lawyer <strong>without genuine intention to retain</strong> them; (2) <strong>after the lawyer states</strong> they are unwilling or unable to represent the client; or (3) <strong>unilaterally</strong>, without a reasonable expectation the lawyer will be retained.<br>Key trap: if the prospective client reasonably believed they were consulting the lawyer for representation, the duty attaches even if no agreement was reached."
  },

  // BATCH 3 — Fees
  {
    id: 21,
    topic: "Fees — Standard, ABA vs. CA",
    front: "What is the standard for fees under ABA vs. CA?",
    back: "<strong>ABA:</strong> fees must be <strong>reasonable</strong>.<br><strong>CA:</strong> fees must not be <strong>illegal or unconscionable</strong> — a LESS strict standard than ABA.<br>Factors for both (mnemonic <strong>TENT FLAW</strong>): <strong>T</strong>ime limitations, <strong>E</strong>xperience/reputation/ability, <strong>N</strong>ature and length of relationship, <strong>T</strong>ime/labor/novelty/difficulty, <strong>F</strong>ee customarily charged, <strong>L</strong>ikelihood of precluding other employment, <strong>A</strong>mount involved/results obtained, <strong>W</strong>hether fixed or contingent.<br><strong>CA additional factors:</strong> fraud/overreaching, failure to disclose material facts, sophistication of parties, amount in proportion to value of services, informed consent."
  },
  {
    id: 22,
    topic: "Fees — Writing Requirement, ABA vs. CA",
    front: "Under CA, when must a fee agreement be in writing? What are the exceptions?",
    back: "<strong>CA:</strong> fee agreement must be in writing if fees will exceed <strong>$1,000</strong>.<br>Exceptions (<strong>CHEW</strong>): <strong>C</strong>orporate client; <strong>H</strong>istory of similar services to same client; <strong>E</strong>mergency; <strong>W</strong>aiver — client waives writing requirement in writing.<br><strong>ABA:</strong> prefers writing but does NOT require it (except for contingency fees).<br>Key trap: ABA never requires writing for regular fees — CA does if over $1,000."
  },
  {
    id: 23,
    topic: "Fees — Contingency Fee Requirements",
    front: "What are the required contents of a contingency fee agreement, and what does CA require in addition?",
    back: "Both ABA and CA require: (1) agreement must be <strong>in writing</strong>; (2) <strong>signed by the client</strong> (CA: also signed by the lawyer); (3) states the <strong>method for calculating the fee</strong> including percentages; (4) states <strong>litigation expenses</strong> to be deducted and whether before or after fee is calculated.<br><strong>CA additionally requires:</strong> statement that the fee is <strong>negotiable</strong> (unless health care malpractice) and whether client must pay for related matters not covered by the agreement."
  },
  {
    id: 24,
    topic: "Fees — Contingency Fee Prohibitions",
    front: "In what two types of matters are contingency fees prohibited for both ABA and CA?",
    back: "Contingency fees are prohibited in: (1) <strong>Domestic relations matters</strong> — when the fee is contingent on securing a divorce or on the amount of alimony/support obtained (NOTE: recovery of past-due support payments IS allowed); (2) <strong>Criminal cases</strong>.<br>Key trap: a contingency fee for recovering <em>past-due</em> spousal support is still prohibited under CA because it is contingent on the amount of support recovered."
  },
  {
    id: 25,
    topic: "Fees — Fee Splitting, ABA vs. CA",
    front: "What are the rules for fee-splitting between lawyers NOT in the same firm? What is the key ABA vs. CA distinction?",
    back: "Both require: (1) client <strong>consents in writing</strong> after full disclosure; (2) total fee is <strong>not increased</strong> because of the split.<br><strong>ABA additionally requires:</strong> the split is <strong>proportionate</strong> to services performed, OR each lawyer assumes <strong>joint responsibility</strong>.<br><strong>CA does NOT require</strong> proportionality or joint responsibility — a referring lawyer who does no work can still receive a referral fee. This is CA's 'pure referral fee' rule."
  },
  {
    id: 26,
    topic: "Fees — Fee Splitting with Non-Lawyers",
    front: "Can a lawyer share fees with a non-lawyer?",
    back: "<strong>Generally no.</strong> Exceptions: (1) payments to a <strong>deceased lawyer's estate</strong>; (2) compensation through <strong>retirement plans</strong> including non-lawyer employees; (3) fees shared with a <strong>nonprofit organization</strong> that referred the client; (4) <strong>CA only:</strong> fees paid to a lawyer referral service.<br>Key trap: a lawyer can never split fees with a non-lawyer simply because they referred the client — that would be a prohibited referral fee arrangement."
  },
  {
    id: 27,
    topic: "Fees — True Retainer, CA Rule",
    front: "What is a 'true retainer' and is it refundable? ABA vs. CA?",
    back: "A true retainer is a fee paid to <strong>ensure the lawyer's availability</strong> to the client for a specified period or matter — it is NOT payment for services.<br><strong>CA:</strong> a true retainer may be <strong>non-refundable</strong> if the client agrees in writing after disclosure that the fee is non-refundable.<br><strong>ABA:</strong> does not have a specific true retainer rule — non-refundable retainers are generally disfavored.<br>Key trap: advance fees must go into a <strong>client trust account</strong> and are refundable if services not performed — a true retainer is different."
  },
  {
    id: 28,
    topic: "Fees — CA Flat Fee",
    front: "What is a CA flat fee, and where does the money go?",
    back: "A CA flat fee is payment for <strong>specified legal services</strong> regardless of time spent. Rules: (1) flat fees over <strong>$1,000 must be in writing</strong> and signed by the client; (2) money <strong>may be deposited into the lawyer's operating account</strong> (unlike advance fees, which go into trust); (3) BUT lawyer must provide written disclosure that client has the right to have the fee placed in trust until earned AND right to a refund for unearned portions.<br>Key trap: flat fees ≠ advance fees — different trust account rules apply."
  },
  {
    id: 29,
    topic: "Fees — Referral Fees, ABA vs. CA",
    front: "What are the rules for referral fees and gifts for recommendations? ABA vs. CA?",
    back: "<strong>ABA:</strong> a lawyer may NOT give <strong>anything of value</strong> to a person for recommending the lawyer's services. Exceptions: reasonable advertising costs, qualified referral services, nominal gifts not intended as compensation, reciprocal referral arrangements (if not exclusive and client is informed).<br><strong>CA:</strong> a lawyer may NOT give or <strong>promise</strong> anything of value to <strong>induce</strong> a recommendation, but MAY give a gift <strong>after</strong> a recommendation is made (as long as it was not promised in advance). CA prohibits the quid pro quo, not the gift itself."
  },
  {
    id: 30,
    topic: "Fees — Client Trust Accounts, ABA vs. CA",
    front: "A lawyer receives client funds. What are the trust account rules, and how does CA differ from ABA?",
    back: "Both: client funds must be kept in a <strong>client trust account</strong>, separate from the lawyer's own funds. Records kept for <strong>5 years</strong>. Disputed funds must stay in trust; undisputed funds must be promptly paid to the client.<br><strong>CA additionally requires:</strong> all trust accounts must be registered with the <strong>State Bar</strong> and lawyers must use an <strong>IOLTA</strong> account. CA presumes prompt payment means within <strong>45 days</strong>."
  },

  // BATCH 4 — Competence, Diligence, Safekeeping, Withdrawal
  {
    id: 31,
    topic: "Duty of Competence — ABA vs. CA",
    front: "What is the duty of competence under ABA vs. CA?",
    back: "<strong>ABA:</strong> lawyer must have the legal <strong>knowledge, skill, thoroughness, and preparation</strong> reasonably necessary for the representation.<br><strong>CA:</strong> lawyer may NOT <strong>intentionally, recklessly, or repeatedly</strong> fail to perform legal services with competence. CA also includes <strong>mental, physical, and emotional ability</strong> as part of competence.<br>Key trap: ABA is a positive standard (must have these things); CA is a negative standard (must not fail in these ways). Both allow associating with a competent lawyer, acquiring skills, or referring out."
  },
  {
    id: 32,
    topic: "Duty of Diligence — ABA vs. CA",
    front: "What is the duty of diligence under ABA vs. CA?",
    back: "<strong>ABA:</strong> lawyer must act with <strong>reasonable diligence and promptness</strong>.<br><strong>CA:</strong> lawyer may NOT <strong>intentionally, repeatedly, recklessly, or with gross negligence</strong> fail to act with reasonable diligence. CA defines reasonable diligence as acting with <strong>commitment and dedication</strong>, without <strong>neglect or undue delay</strong>.<br>Key trap: CA requires more than mere negligence — must be intentional, repeated, reckless, or grossly negligent. A single instance of ordinary negligence may not violate CA's diligence rule."
  },
  {
    id: 33,
    topic: "Scope of Representation",
    front: "Who decides legal strategy vs. the goals of representation?",
    back: "<strong>Lawyer decides the means</strong> — legal strategy, what motions to file, what witnesses to call, what questions to ask.<br><strong>Client decides the ends</strong> — whether to settle, whether to plead guilty, whether to waive jury trial, whether to testify.<br>Key trap: if a client tells a lawyer to reject a settlement offer and the lawyer rejects it without consulting the client, that violates both the <strong>duty to communicate</strong> AND the <strong>scope of representation</strong> — the settlement decision belongs to the client."
  },
  {
    id: 34,
    topic: "Duty to Safekeep Property",
    front: "What must a lawyer do with client property? List the key safekeeping rules.",
    back: "Lawyer must hold client property <strong>separate</strong> from the lawyer's own property: (1) money goes in a <strong>client trust account</strong>; (2) physical property must be <strong>identified, labeled, stored safely, and tracked in a written journal</strong>; (3) accounting records kept for <strong>5 years</strong>; (4) disputed funds stay in trust until resolved; (5) undisputed funds paid promptly (CA: within 45 days); (6) CA requires trust accounts registered with <strong>State Bar</strong> and use of <strong>IOLTA</strong>.<br>Key trap: a lawyer may deposit their OWN funds into the trust account ONLY to cover <strong>bank service charges</strong>."
  },
  {
    id: 35,
    topic: "Withdrawal — Mandatory, ABA vs. CA",
    front: "What are the grounds for MANDATORY withdrawal? ABA vs. CA?",
    back: "Both — lawyer MUST withdraw when: (1) continued representation would violate <strong>ethical rules</strong> (ABA: also 'any other law'; CA: limited to ethical rules and State Bar Act); (2) lawyer's <strong>mental or physical condition</strong> materially impairs ability (ABA) / renders representation unreasonably difficult (CA); (3) lawyer is <strong>discharged</strong> by client.<br><strong>CA only additionally:</strong> lawyer knows client is bringing action <strong>without probable cause to harass or maliciously injure</strong> another person.<br>Key trap: ABA mandatory withdrawal includes violation of ANY law; CA is narrower."
  },
  {
    id: 36,
    topic: "Withdrawal — Permissive, ABA vs. CA",
    front: "What are the grounds for PERMISSIVE withdrawal? What does CA add beyond ABA?",
    back: "Both ABA and CA — lawyer MAY withdraw when: (1) client uses lawyer's services to commit <strong>crime or fraud</strong>; (2) representation has become <strong>unreasonably difficult</strong>; (3) client <strong>fails to fulfill a material obligation</strong>; (4) <strong>other good cause</strong>.<br><strong>ABA additionally:</strong> withdrawal without material adverse effect; unreasonable financial burden; client's action is repugnant; fundamental disagreement.<br><strong>CA additionally:</strong> client insists on action not warranted under existing law; continued representation likely to violate CA rules; lawyer <strong>unable to work with co-counsel</strong> in best interest of client."
  },
  {
    id: 37,
    topic: "Withdrawal — Duties to Client Upon Termination",
    front: "When a lawyer withdraws, what three duties do they owe the client?",
    back: "Upon withdrawal, lawyer must: (1) give <strong>reasonable notice</strong> to allow client time to find new counsel; (2) <strong>surrender all papers and property</strong> — CA requires return of ALL client papers whether or not client has paid; ABA requires return of papers 'to which the client is entitled'; (3) <strong>refund any unearned fees</strong>.<br>Lawyer may retain a copy of papers at their own expense. Lawyer may also keep a <strong>true retainer</strong> paid to ensure availability."
  },
  {
    id: 38,
    topic: "Withdrawal — Mandatory, Key ABA vs. CA Distinction",
    front: "Lawyer discovers mid-representation that continuing will require violating an ethical rule. Must the lawyer withdraw under ABA? Under CA?",
    back: "<strong>ABA:</strong> mandatory withdrawal if continued representation WILL result in violation of ethical rules or other law. If merely 'likely' to result in a violation, withdrawal is permissive but not required.<br><strong>CA:</strong> mandatory withdrawal if lawyer <strong>knows or should know</strong> that continued representation will result in a violation of CA rules or the State Bar Act. CA also adds: frivolous litigation is grounds for mandatory withdrawal.<br>Key trap: ABA uses 'will result'; CA uses 'knows or should know' — CA captures a broader range."
  },
  {
    id: 39,
    topic: "Fees / Safekeeping — Advance Fees vs. Flat Fees",
    front: "A lawyer is paid $5,000 in advance for future services. Where does that money go, and can the lawyer use it?",
    back: "<strong>Advance fees</strong> must go into a <strong>client trust account</strong> and may only be withdrawn as earned. This applies under both ABA and CA.<br>Key trap: CA <strong>flat fees</strong> (payment for a specified legal service regardless of time spent) are different — they MAY be deposited into the lawyer's <strong>operating account</strong>, but the lawyer must provide written disclosure to the client of their right to have the money placed in trust and their right to a refund for unearned portions."
  },
  {
    id: 40,
    topic: "Withdrawal — Lawyer's Health, ABA vs. CA",
    front: "A lawyer has a mental health condition making it harder to represent a client effectively. Must they withdraw under ABA? Under CA?",
    back: "<strong>ABA:</strong> mandatory withdrawal only if the condition <strong>materially impairs</strong> the lawyer's ability to represent the client. If it merely makes representation difficult but not impaired, withdrawal is permissive.<br><strong>CA:</strong> mandatory withdrawal if the condition <strong>renders it unreasonably difficult</strong> to carry out representation effectively — a slightly lower bar than ABA's 'materially impairs.'<br>Key trap: neither rule requires withdrawal the moment any difficulty arises — the standard requires meaningful impairment."
  },

  // BATCH 5 — Advertising, Solicitation, UPL, Supervision
  {
    id: 41,
    topic: "Advertising — General Rule, ABA vs. CA",
    front: "What is the general rule for lawyer advertising, and what must all ads include?",
    back: "Advertising is generally <strong>permitted</strong> as long as it is <strong>not false or misleading</strong>.<br><strong>ABA:</strong> ads must include name and contact information of at least one lawyer or firm responsible. Prohibits false/misleading communications containing a <strong>material</strong> misrepresentation.<br><strong>CA:</strong> ads must include name and address of the lawyer responsible. Prohibits false or misleading statements — <strong>materiality is NOT required</strong> under CA, so CA is stricter."
  },
  {
    id: 42,
    topic: "Advertising — CA Presumed Violations",
    front: "What communications does California PRESUME to be false or misleading?",
    back: "CA presumes the following are violations: (1) <strong>Guarantees or warranties</strong> about the outcome of a legal matter; (2) <strong>Testimonials or endorsements</strong> without a disclaimer; (3) <strong>Dramatizations</strong> or impersonations without a disclaimer; (4) <strong>'No fee without recovery'</strong> statements unless client liability for costs is disclosed; (5) <strong>Solicitations in prisons or hospitals</strong>.<br>Key trap: under ABA these are not automatically presumed violations — CA is more restrictive."
  },
  {
    id: 43,
    topic: "Advertising — Specialists",
    front: "Can a lawyer claim to be a 'specialist'? What is required?",
    back: "A lawyer may state they <strong>practice</strong> in a field or that their firm <strong>specializes</strong> in a field — this is allowed. But a lawyer may NOT claim to be a <strong>certified specialist</strong> unless: (1) they have been <strong>certified by the ABA or a state-approved organization</strong>; AND (2) the <strong>name of the certifying organization is clearly identified</strong> in the communication.<br><strong>CA additionally:</strong> the certifying organization must be accredited by the <strong>CA State Bar</strong>.<br>Key trap: saying 'I specialize in criminal law' is allowed; claiming 'certified specialist' without proper certification is not."
  },
  {
    id: 44,
    topic: "Solicitation — General Rule and Exceptions",
    front: "What is the general rule on solicitation, and what are the exceptions?",
    back: "A lawyer may NOT solicit professional employment through <strong>in-person, live telephone, or real-time electronic contact</strong> (ABA includes real-time electronic; CA also prohibits instant messaging and texting) when a significant motive is pecuniary gain.<br><strong>Exceptions</strong> — solicitation is allowed when the prospective client is: (1) a <strong>family member</strong>; (2) someone with a <strong>close personal relationship</strong>; (3) someone with a <strong>prior professional relationship</strong>; (4) <strong>ABA only:</strong> persons who routinely use that type of legal service for business purposes.<br>Key trap: solicitation rules apply to LIVE contact — written mail/email is advertising, not solicitation."
  },
  {
    id: 45,
    topic: "Solicitation — CA Targeted Mail Rule",
    front: "CA has a specific rule about targeted mail to people known to need legal services. What is it?",
    back: "<strong>CA only:</strong> targeted written or recorded solicitations to a person <strong>known to be in need of legal services</strong> in a particular matter must include the word <strong>'Advertisement'</strong> (or similar) prominently: (1) on the <strong>outside of mailing envelopes</strong>; and (2) at the <strong>beginning and end</strong> of all recorded or electronic communications.<br>Key trap: this rule applies to targeted solicitations — not general advertising. Only applies when the lawyer knows the specific person needs legal help."
  },
  {
    id: 46,
    topic: "Solicitation — Runners and Cappers",
    front: "What is the rule on runners and cappers?",
    back: "A lawyer may NOT employ a <strong>runner or capper</strong> — an agent who monitors events at public places (e.g., accidents, hospitals, prisons) to solicit clients.<br><strong>CA:</strong> violating this rule subjects the lawyer to both <strong>professional discipline AND criminal liability</strong>. This is one of the few PR rules in CA with criminal consequences.<br>Key trap: the prohibition applies even if the runner's actions would otherwise fall within a solicitation exception — using a paid agent to solicit is categorically prohibited."
  },
  {
    id: 47,
    topic: "Unauthorized Practice of Law",
    front: "What is the rule on unauthorized practice of law (UPL)?",
    back: "A lawyer may NOT practice law with or assist a <strong>non-lawyer</strong> in practicing law: (1) a lawyer shall NOT share legal fees with a non-lawyer; (2) a non-lawyer shall NOT <strong>direct or control</strong> the lawyer's professional judgment; (3) a lawyer may NOT form a <strong>partnership</strong> with a non-lawyer if any activities constitute the practice of law.<br><strong>CA only:</strong> a lawyer may hire a <strong>disbarred, suspended, or resigned</strong> lawyer for non-legal tasks ONLY with written notice to the State Bar — the disbarred lawyer may NOT give legal advice or meet with clients about legal matters."
  },
  {
    id: 48,
    topic: "Liability for Other Lawyers — Subordinate Lawyers",
    front: "A subordinate lawyer follows a supervising lawyer's instructions on an ethically questionable matter. Is the subordinate protected from discipline?",
    back: "A subordinate lawyer is <strong>bound by the rules</strong> regardless of a supervisor's directive. However, a subordinate does NOT violate the rules if they act in accordance with a <strong>supervisory lawyer's reasonable resolution of an arguable question</strong> of professional duty.<br>Key trap: if the conduct is <strong>clearly a violation</strong>, following orders is NO defense. The subordinate must conduct their own analysis. 'Reasonable minds could differ' is the test."
  },
  {
    id: 49,
    topic: "Liability for Other Lawyers — Supervising Lawyers",
    front: "When is a supervising lawyer liable for a subordinate's ethical violation?",
    back: "A supervising lawyer is liable for a subordinate's misconduct if: (1) the supervising lawyer <strong>ordered or ratified</strong> the conduct; OR (2) the supervising lawyer <strong>knew of the misconduct</strong> at a time when its consequences could have been avoided or mitigated, and <strong>failed to take remedial action</strong>.<br>Key trap: a supervisor is NOT automatically liable just because a subordinate violated the rules — liability requires knowledge + failure to act, or direct ratification."
  },
  {
    id: 50,
    topic: "Liability for Other Lawyers — Managerial Authority",
    front: "A law firm partner knows a junior associate is handling a matter with a conflict of interest but does nothing. Is the partner subject to discipline?",
    back: "Yes — a lawyer with <strong>managerial or supervisory authority</strong> must make <strong>reasonable efforts</strong> to ensure the firm's lawyers and non-lawyers comply with ethical rules. This includes establishing policies and procedures (e.g., conflict-check systems). If the partner knew of the conflict and could have mitigated it but failed to act, the partner may be subject to discipline.<br>Key trap: the duty applies to <strong>both lawyers AND non-lawyer staff</strong> (e.g., paralegals, support staff)."
  },

  // BATCH 6 — Duty of Candor, Fairness, Duties During Litigation
  {
    id: 51,
    topic: "Duty of Candor — General Rule",
    front: "What is the duty of candor to the tribunal? List the three core prohibitions.",
    back: "A lawyer must NOT: (1) <strong>knowingly make a false statement</strong> of fact or law to a tribunal; (2) <strong>fail to disclose adverse controlling legal authority</strong> not disclosed by opposing counsel; (3) <strong>offer evidence the lawyer knows is false</strong> — including testimony from a witness or client.<br>Key trap: the duty of candor applies not just in court but in <strong>ancillary proceedings</strong> such as depositions. CA adds: lawyer must not <strong>knowingly misquote</strong> a book or other legal authority."
  },
  {
    id: 52,
    topic: "Duty of Candor — Client Perjury, ABA vs. CA",
    front: "Lawyer learns before trial that her client plans to testify falsely. What must the lawyer do?",
    back: "Lawyer must: (1) <strong>urge the client not to testify falsely</strong>; (2) if client refuses, lawyer may seek court <strong>permission to withdraw</strong>; (3) if withdrawal is denied or not feasible:<br><strong>ABA</strong> — lawyer MUST notify the tribunal, even if it requires disclosing confidential information.<br><strong>CA</strong> — lawyer must NOT breach client confidentiality; instead CA allows the lawyer to permit the client to testify in <strong>narrative form</strong>.<br>Key trap: CA never requires disclosure of client perjury — ABA does if withdrawal fails."
  },
  {
    id: 53,
    topic: "Duty of Candor — Duration",
    front: "How long does the duty of candor last?",
    back: "The duty of candor continues until <strong>final judgment has been affirmed on appeal or the time for appeal has passed</strong>. This means a lawyer who learns after trial (but before judgment is final) that evidence presented was false must still take remedial measures.<br>Key trap: the duty does not end when the trial ends — it extends through the entire appellate period."
  },
  {
    id: 54,
    topic: "Duty of Candor / Fairness — Trial Publicity",
    front: "What is the rule on trial publicity — when may a lawyer make statements to the media?",
    back: "A lawyer may NOT make an out-of-court statement the lawyer knows or should know will be disseminated publicly and has a <strong>substantial likelihood of materially prejudicing</strong> the proceeding.<br>A lawyer MAY state: the claim/offense/defense, information in the public record, status of the investigation, identity of a suspect, requests for assistance, and warnings of danger.<br>Exception: a lawyer MAY make a statement to <strong>mitigate recent prejudicial publicity</strong>."
  },
  {
    id: 55,
    topic: "Duties During Litigation — Prosecutor's Special Duties",
    front: "What are the special duties of a prosecutor?",
    back: "A prosecutor must: (1) not prosecute without <strong>probable cause</strong>; (2) ensure defendant is advised of <strong>right to counsel</strong>; (3) timely disclose all <strong>exculpatory evidence</strong>; (4) after conviction, disclose new evidence creating a <strong>reasonable likelihood</strong> defendant was wrongfully convicted and investigate; (5) NOT seek <strong>waiver of pretrial rights</strong> from unrepresented defendant; (6) NOT make extrajudicial statements heightening <strong>public condemnation</strong> of the accused.<br>Key trap: the duty to disclose exculpatory evidence continues <strong>after conviction</strong> — it is an ongoing obligation."
  },
  {
    id: 56,
    topic: "Duty of Fairness — No Contact with Represented Parties",
    front: "What is the rule when a lawyer communicates with a represented party?",
    back: "A lawyer may NOT communicate directly or indirectly about the subject matter of the representation with a person the lawyer <strong>knows is represented by counsel</strong>, without the consent of that person's lawyer. The rule applies even if the <strong>represented person initiates</strong> contact.<br>Key trap: for organizational clients, the lawyer must get the organization's lawyer's consent before communicating with any officer, director, or employee whose conduct could be <strong>imputed to the organization</strong> for liability purposes. Former employees are generally okay to contact."
  },
  {
    id: 57,
    topic: "Duty of Fairness — Unrepresented Parties",
    front: "What is the rule when a lawyer communicates with an UNREPRESENTED party?",
    back: "When dealing with an unrepresented person, a lawyer must NOT: (1) <strong>state or imply</strong> they are disinterested; (2) give the person <strong>legal advice</strong> other than to seek independent counsel. If the unrepresented person's interests conflict with the lawyer's client, the lawyer may NOT offer advice except to recommend they get a lawyer.<br><strong>CA additionally:</strong> lawyer must not seek to obtain <strong>privileged or confidential information</strong> from the unrepresented party."
  },
  {
    id: 58,
    topic: "Duty of Fairness — Inadvertent Disclosure",
    front: "A lawyer inadvertently receives opposing counsel's privileged documents. What must they do?",
    back: "Upon receiving inadvertently disclosed documents, the receiving lawyer must: (1) <strong>promptly notify the sender</strong>; (2) <strong>stop reviewing</strong> the documents; (3) <strong>not use</strong> the documents to their advantage. The inadvertent disclosure does NOT automatically waive the privilege if the holder took reasonable steps to prevent and rectify the error.<br><strong>CA additionally:</strong> if the lawyer knows or should know the documents are privileged or work product, the lawyer must <strong>limit examination</strong> to only what is necessary to determine if they are protected."
  },
  {
    id: 59,
    topic: "Duty of Fairness — Witness Payments",
    front: "Can a lawyer pay a witness? What is the rule on witness payments?",
    back: "A lawyer may NOT pay a witness to <strong>induce specific testimony</strong> (i.e., pay for what they say). A lawyer MAY: (1) pay a witness's <strong>reasonable expenses</strong> related to testifying (e.g., travel, lost time); (2) pay a reasonable fee to an <strong>expert witness</strong>.<br><strong>CA:</strong> it is a <strong>felony</strong> to pay a witness to influence their testimony or to cause them not to attend a trial or proceeding.<br>Key trap: paying an expert witness a reasonable fee is always allowed — paying a fact witness for their testimony is never allowed."
  },
  {
    id: 60,
    topic: "Duty of Fairness — Lawyer as Witness",
    front: "Can a lawyer be a witness in their own client's case?",
    back: "Generally <strong>no</strong> — a lawyer may NOT act as both advocate and witness in the same trial. Exceptions: (1) testimony relates to an <strong>uncontested issue</strong>; (2) testimony relates to the <strong>nature and value of legal services</strong> rendered; (3) <strong>ABA only:</strong> disqualification would cause <strong>substantial hardship</strong> to the client; (4) <strong>CA only:</strong> the client gives <strong>informed written consent</strong>.<br>Key trap: this conflict is <strong>personal</strong> to the lawyer-witness and is NOT imputed to the rest of the firm under either ABA or CA."
  },

  // BATCH 7 — Reporting, Duty to Public/Profession, Remaining Duty of Loyalty Topics
  {
    id: 61,
    topic: "Reporting Ethical Violations — ABA vs. CA",
    front: "Under ABA, when must a lawyer report another lawyer's misconduct?",
    back: "<strong>ABA:</strong> a lawyer MUST report misconduct of another lawyer if the lawyer has <strong>knowledge</strong> (not mere suspicion) that the other lawyer committed a violation raising a <strong>substantial question</strong> as to their <strong>honesty, trustworthiness, or fitness</strong> as a lawyer.<br><strong>CA:</strong> requires reporting when the lawyer has <strong>credible evidence</strong> — actual knowledge is NOT required. Also, <strong>CA requires self-reporting</strong> within 30 days of certain triggering events; ABA has no self-reporting requirement."
  },
  {
    id: 62,
    topic: "Reporting Ethical Violations — CA Self-Reporting",
    front: "What triggers CA's mandatory self-reporting requirement?",
    back: "A CA lawyer must self-report <strong>within 30 days</strong> of: (1) being <strong>sued for malpractice 3 times</strong> in 12 months; (2) being found <strong>civilly liable for fraud</strong>, breach of fiduciary duty, or similar; (3) being <strong>sanctioned</strong> more than $1,000; (4) being <strong>charged with a felony</strong>; (5) being <strong>convicted</strong> of a serious crime; (6) being <strong>disciplined</strong> in CA or another jurisdiction.<br>Key trap: ABA has <strong>no self-reporting requirement</strong> — this is CA only. Failure to self-report is itself grounds for discipline."
  },
  {
    id: 63,
    topic: "Duty to Public/Profession",
    front: "What is the duty to the public and profession — what conduct is prohibited?",
    back: "A lawyer must NOT: (1) make a <strong>false statement</strong> of material fact or law; (2) <strong>fail to disclose</strong> material facts not protected by confidentiality; (3) engage in <strong>dishonesty, fraud, deceit, or misrepresentation</strong>; (4) bring <strong>frivolous claims</strong> without good faith basis in law and fact; (5) <strong>counsel a client</strong> to commit criminal or fraudulent conduct.<br><strong>CA additionally:</strong> no <strong>harassment or discrimination</strong>; no <strong>threatening criminal/administrative/disciplinary charges</strong> to gain advantage in a civil dispute (the 'threat rule' — CA only)."
  },
  {
    id: 64,
    topic: "Duty to Public/Profession — CA Threat Rule",
    front: "What is the CA 'threat rule'?",
    back: "<strong>CA only:</strong> a lawyer may NOT <strong>threaten to present criminal, administrative, or disciplinary charges</strong> against a person in order to obtain an advantage in a <strong>civil dispute</strong>. This prohibition extends to threats of administrative and disciplinary charges, not just criminal charges.<br>Key trap: this rule does NOT exist under ABA. On a CA bar essay, if you see a lawyer threatening to report someone criminally to settle a civil case — this is a CA threat rule violation."
  },
  {
    id: 65,
    topic: "Duty of Loyalty — Business Transactions with Client",
    front: "What are the rules on business transactions between a lawyer and client?",
    back: "A lawyer may NOT enter a business transaction with a client or acquire an adverse ownership/financial interest, UNLESS: (1) terms are <strong>fair and reasonable</strong> to the client and <strong>fully disclosed in writing</strong>; (2) client is advised in writing to <strong>seek independent counsel</strong> (CA: client must actually be represented by independent counsel of client's choice); (3) client gives <strong>informed written consent</strong> to the essential terms and the lawyer's role.<br>Exception: does not apply to <strong>standard commercial transactions</strong> the client generally makes available to the public."
  },
  {
    id: 66,
    topic: "Duty of Loyalty — Literary/Media Rights, ABA vs. CA",
    front: "What is the rule on a lawyer acquiring literary or media rights based on the representation?",
    back: "<strong>ABA:</strong> prior to the <strong>conclusion of representation</strong>, a lawyer may NOT make or negotiate an agreement giving the lawyer literary or media rights to a portrayal based on information relating to the representation.<br><strong>CA:</strong> no specific literary rights rule — CA analyzes this under the <strong>business transactions with client</strong> rule instead.<br>Key trap: the ABA prohibition is only PRIOR to conclusion of representation — after the matter ends, it is permitted. Under CA, business transaction rules would apply."
  },
  {
    id: 67,
    topic: "Duty of Loyalty — Gifts from Clients",
    front: "What is the rule on a lawyer soliciting or accepting gifts from a client?",
    back: "A lawyer may NOT <strong>solicit</strong> a substantial gift from a client, or <strong>prepare an instrument</strong> (e.g., a will or trust) that gives a substantial gift to the lawyer or a lawyer's relative, UNLESS the client is <strong>related</strong> to the lawyer by blood or affinity.<br><strong>CA additionally:</strong> a lawyer may accept a gift if the client was <strong>advised by an independent lawyer</strong> who provided a certificate of independent review.<br>Key trap: a lawyer may RECEIVE (but not solicit) a gift from a client if it is fair and not a product of undue influence — the prohibition is on soliciting and on drafting instruments that benefit the lawyer."
  },
  {
    id: 68,
    topic: "Duty of Loyalty — Limiting Malpractice, ABA vs. CA",
    front: "What is the rule on limiting malpractice liability? ABA vs. CA?",
    back: "<strong>ABA:</strong> a lawyer MAY limit malpractice liability ONLY if the client is <strong>represented by independent counsel</strong> in making the agreement.<br><strong>CA:</strong> a lawyer may NEVER contract with a client to <strong>limit malpractice liability</strong>. This is an absolute prohibition in CA — no exception, no matter how sophisticated the client or what counsel they have.<br>Key trap: agreements to <strong>arbitrate</strong> malpractice claims are treated differently — those ARE allowed if the client is informed (ABA). CA's ban is specifically on limiting the scope of liability."
  },
  {
    id: 69,
    topic: "Duty of Loyalty — Settlement of Malpractice Claims",
    front: "What is the rule on settling malpractice claims with a client?",
    back: "A lawyer may NOT settle a malpractice claim or potential claim with an <strong>unrepresented</strong> current or former client UNLESS the client is: (1) <strong>advised in writing</strong> to seek independent counsel; AND (2) given a <strong>reasonable opportunity</strong> to do so. If the client IS represented by independent counsel, the settlement may proceed.<br>Key trap: this rule applies to BOTH current and former clients. The goal is to prevent lawyers from pressuring unrepresented clients into bad settlements of valid malpractice claims."
  },
  {
    id: 70,
    topic: "Duty of Loyalty — Financial Assistance, ABA vs. CA",
    front: "What is the rule on financial assistance to clients in litigation? ABA vs. CA?",
    back: "<strong>ABA:</strong> lawyer may NOT provide financial assistance to a client in connection with litigation, EXCEPT: (1) advancing <strong>court costs and litigation expenses</strong> in contingency cases (repayment contingent on outcome); (2) paying court costs for <strong>indigent clients</strong> (no repayment required); pro bono/clinic clients may receive modest gifts for food, rent, transport, medicine.<br><strong>CA:</strong> lawyer may NOT pay any personal or business expenses of the client (stricter than ABA). BUT CA allows a lawyer to <strong>lend money</strong> to the client for any purpose AFTER employment begins, if the client gives a <strong>written IOU</strong>.<br>Key trap: CA's loan rule is more permissive in one way (any purpose) but requires a written promise to repay."
  }
  // BATCH 8 — Missing Rules & Sub-Rules (Audit Additions)
  {
    id: 71,
    topic: "Duty of Loyalty — Former Client Conflicts",
    front: "What is the rule on representing a new client against a FORMER client?",
    back: "A lawyer may NOT represent a new client in the <strong>same or substantially related matter</strong> in which the new client's interests are <strong>materially adverse</strong> to the former client, unless the former client gives: <strong>ABA:</strong> informed consent, confirmed in writing. <strong>CA:</strong> informed written consent.<br>'Substantially related' means the matters involve the same transaction or legal dispute, or there is a substantial risk the lawyer acquired confidential information in the prior matter that could be used against the former client.<br>Key trap: unlike current client conflicts, former client conflicts only require material adversity — not direct adversity."
  },
  {
    id: 72,
    topic: "Duty of Loyalty — Government Employee Conflicts",
    front: "What are the conflict rules for former and current government employee lawyers?",
    back: "<strong>Former government employee:</strong> may NOT represent a private client in a matter in which the lawyer <strong>participated personally and substantially</strong> as a government employee, unless the government agency gives informed consent (ABA: confirmed in writing; CA: informed written consent).<br><strong>Current government employee:</strong> may NOT participate in a matter in which the lawyer <strong>participated personally and substantially</strong> while in private practice, unless the government agency gives informed consent.<br>Key trap: the same 'personally and substantially' standard applies to both. The rule applies regardless of whether the lawyer is taking a position adverse to the government."
  },
  {
    id: 73,
    topic: "Duty of Loyalty — Sexual Relations with Client",
    front: "What is the rule on sexual relations with a client? ABA vs. CA?",
    back: "<strong>ABA:</strong> a lawyer may NOT have sexual relations with a client UNLESS a consensual sexual relationship existed <strong>before</strong> the attorney-client relationship commenced.<br><strong>CA:</strong> same rule, BUT the ban does NOT apply to the lawyer's <strong>spouse or registered domestic partner</strong>. CA also defines sexual relations broadly as sexual intercourse or the touching of an intimate part for the purpose of sexual arousal, gratification, or abuse.<br>Key trap: this conflict is <strong>personal</strong> to the lawyer and is NOT imputed to the lawyer's firm."
  },
  {
    id: 74,
    topic: "Duty of Loyalty — Proprietary Interest, ABA vs. CA",
    front: "What is the rule on a lawyer acquiring a proprietary interest in a client's case?",
    back: "<strong>ABA:</strong> a lawyer may NOT acquire a <strong>proprietary interest in the cause of action or subject matter of the litigation</strong>, EXCEPT: (1) a lien to secure the lawyer's fees; (2) a reasonable contingency fee in a civil case.<br><strong>CA:</strong> does NOT have an equivalent proprietary interest rule. Instead, CA analyzes this under the <strong>business transactions with client rule</strong>. CA does allow liens to secure fees if it complies with business transaction rules. CA does NOT allow <strong>retaining liens</strong>.<br>Key trap: under ABA, if the lawyer's interest is related to the litigation itself (e.g., % of the lawsuit), the proprietary interest rule applies. If the interest is unrelated to the litigation (e.g., stock in client's company), the business transaction rule applies."
  },
  {
    id: 75,
    topic: "Duty of Loyalty — CA No-Risk Disclosure Rule",
    front: "Under CA, when must a lawyer disclose a relationship even if there is NO significant risk to the representation?",
    back: "<strong>CA only:</strong> even if there is NO significant risk of material limitation, a lawyer must provide <strong>written disclosure</strong> if the lawyer has any of the following relationships with a party or witness in the matter: (1) a <strong>personal, professional, business, or financial relationship</strong>; (2) is <strong>related to or lives with</strong> the party or witness; or (3) has an <strong>intimate relationship</strong> with the party or witness.<br>Key trap: this is unique to CA — ABA only requires disclosure when there IS a significant risk. Under CA, the mere existence of a relationship triggers a disclosure obligation even without any actual risk."
  },
  {
    id: 76,
    topic: "Duty to Communicate — Key Rules",
    front: "What are the key rules under the duty to communicate?",
    back: "A lawyer must: (1) <strong>promptly inform</strong> the client of any decision or circumstance requiring the client's informed consent; (2) keep the client <strong>reasonably informed</strong> about the status of the matter; (3) <strong>promptly respond</strong> to reasonable requests for information; (4) explain matters so the client can make <strong>informed decisions</strong>.<br><strong>CA specifically:</strong> lawyer must notify the client of any offer to plead guilty/no contest in a criminal matter, and any written settlement offer in a civil matter. Lawyer must also notify client of funds received on client's behalf <strong>within 14 days</strong>.<br>Exception: lawyer may delay communication if the lawyer reasonably believes the client would react in a way that may cause <strong>imminent harm</strong> to the client or others."
  },
  {
    id: 77,
    topic: "Fees — Fee Dispute Arbitration, ABA vs. CA",
    front: "What is the rule on fee dispute arbitration? ABA vs. CA?",
    back: "<strong>CA:</strong> a lawyer is <strong>required to notify</strong> the client of their right to mandatory fee dispute arbitration before suing the client for fees. The client may <strong>elect arbitration</strong> as of right, unless both parties agreed in writing to mandatory arbitration at the outset.<br><strong>ABA:</strong> arbitration is only required if such a procedure has been established as mandatory by a <strong>state bar or law</strong> — ABA itself does not mandate it.<br>Key trap: under CA, the client gets to choose arbitration — the lawyer cannot force it, but the lawyer also cannot sue for fees without first giving the client notice of this right."
  },
  {
    id: 78,
    topic: "Duty of Loyalty — Sale of Law Practice, ABA vs. CA",
    front: "What are the rules on selling a law practice? ABA vs. CA?",
    back: "<strong>ABA:</strong> sale of the <strong>entire practice</strong> (or an entire area of practice) is permitted if: (1) the selling lawyer ceases to practice law <strong>in the geographic area</strong>; (2) the selling lawyer exercises good faith in finding a buyer; (3) client fees are not increased; (4) notice is provided to clients.<br><strong>CA:</strong> sale of <strong>substantially all</strong> of the practice is permitted — does NOT require cessation of practice in the geographic area. CA also does not require sale of the entire practice.<br>Key trap: ABA requires selling the ENTIRE practice and stopping practice in that area; CA only requires substantially all and has no geographic restriction."
  },
  {
    id: 79,
    topic: "Duty of Fairness — Honesty to Third Parties",
    front: "What is the duty of honesty when a lawyer deals with third parties (not the tribunal)?",
    back: "When representing a client, a lawyer must NOT knowingly: (1) make a <strong>false statement of material fact or law</strong> to a third person; (2) <strong>fail to disclose a material fact</strong> when disclosure is necessary to avoid assisting a criminal or fraudulent act by the client (unless prohibited by the duty of confidentiality).<br>Key trap: this is distinct from the duty of candor to the tribunal — the duty of candor applies to courts; the duty of honesty to third parties applies to opposing counsel, opposing parties, and others. The duty of honesty to third parties does NOT require disclosing all facts — only prohibits active misrepresentation and fraud-assisting omissions."
  },
  {
    id: 80,
    topic: "Duty of Loyalty — Noncompete Agreements",
    front: "Can a lawyer enter a noncompete agreement restricting their right to practice after leaving a firm?",
    back: "<strong>No</strong> — a lawyer may NOT offer or enter into a <strong>partnership, employment, or separation agreement</strong> that restricts the lawyer's right to practice law after termination of the relationship. A lawyer also may NOT enter into an agreement with a client that <strong>restricts the lawyer's right to practice</strong>.<br><strong>Exception:</strong> the rule does NOT apply to agreements for <strong>retirement benefits</strong> — a lawyer may accept retirement benefits even if conditioned on not competing.<br>Key trap: noncompete clauses are common in many professions but are categorically prohibited for lawyers — even if the lawyer agreed to them voluntarily."
  },
  {
    id: 81,
    topic: "Duty of Loyalty — Compensation from Third Parties",
    front: "A third party (e.g., an insurance company) wants to pay a lawyer to represent a client. Is this allowed?",
    back: "Yes, but only if ALL three conditions are met: (1) the client gives <strong>informed consent</strong> (ABA) / <strong>informed written consent</strong> (CA); (2) there is <strong>no interference</strong> with the lawyer's independent professional judgment or the lawyer-client relationship; (3) information relating to the representation remains <strong>confidential</strong>.<br>Key trap: the classic scenario is an insurance company paying a lawyer to defend the insured — CA specifically allows this arrangement. The lawyer's duty of loyalty runs to the <strong>insured (client)</strong>, not the insurance company, even though the insurer is paying."
  },
  {
    id: 82,
    topic: "Duty of Loyalty — Between Current Clients, Direct Adversity",
    front: "Lawyer represents Client A in a contract dispute. Client B (also a current client in an unrelated matter) wants to sue Client A. Can the lawyer represent Client B?",
    back: "<strong>No</strong> — representing Client B against Client A would be <strong>directly adverse</strong> to a current client, which is a concurrent conflict of interest. This applies even if the two matters are completely unrelated.<br>Exception: the lawyer may proceed ONLY if: (1) lawyer reasonably believes they can provide competent and diligent representation to each; (2) not prohibited by law; (3) no claims by one client against the other in the same proceeding; AND (4) both clients give informed consent (ABA: confirmed in writing; CA: informed written consent).<br>Key trap: even economic adversity between two clients in unrelated matters can trigger this rule — it is not limited to litigation."
  },
  {
    id: 83,
    topic: "Duty of Loyalty — Prospective Client Conflicts",
    front: "A prospective client consults Lawyer but does not hire them. Can the lawyer later represent someone adverse to that prospective client?",
    back: "<strong>CA:</strong> the former client conflict rules apply if the lawyer <strong>acquired confidential information</strong> from the prospective client.<br><strong>ABA:</strong> the conflict rules apply if the lawyer acquired information that <strong>could be significantly harmful</strong> to the prospective client.<br>The conflict can be waived by both the affected client and the prospective client with informed consent. It is also subject to imputed disqualification and screening procedures.<br>Key trap: the prospective client conflict is triggered by the type of information shared, not just the fact of a consultation — CA is broader (any confidential information) vs. ABA (significantly harmful information)."
  },
  {
    id: 84,
    topic: "Professional Integrity — Grounds for Discipline",
    front: "What conduct can subject a lawyer to discipline beyond violation of the PR rules themselves?",
    back: "<strong>ABA:</strong> a lawyer may be disciplined for: (1) violating or knowingly assisting/inducing a violation of the rules; (2) committing a <strong>criminal act</strong> that reflects adversely on honesty, trustworthiness, or fitness as a lawyer; (3) engaging in conduct involving <strong>dishonesty, fraud, deceit, or misrepresentation</strong>; (4) conduct <strong>prejudicial to the administration of justice</strong>.<br><strong>CA additionally:</strong> committing an act involving <strong>moral turpitude, dishonesty, or corruption</strong>; no harassment or discrimination; no threats to gain civil advantage (threat rule); no suggesting ability to improperly influence a government official.<br>Key trap: a lawyer can be disciplined for conduct outside the practice of law (e.g., personal criminal conduct) if it reflects on fitness as a lawyer."
  },
  {
    id: 85,
    topic: "Professional Integrity — Duty to Maintain Professional Independence",
    front: "What restrictions exist on a lawyer forming a partnership or professional corporation with non-lawyers?",
    back: "A lawyer may NOT form a <strong>partnership with a non-lawyer</strong> if ANY of the partnership activities constitute the practice of law.<br>A lawyer may NOT practice law in a <strong>professional corporation or for-profit association</strong> if a non-lawyer has any: (1) ownership interest; (2) position of management; or (3) ability to <strong>direct or control</strong> the lawyer's professional judgment.<br><strong>CA:</strong> officers, directors, and shareholders of a CA law corporation rendering legal services must be <strong>active members of the State Bar</strong>.<br>Key trap: a non-lawyer may work FOR a law firm (as staff, paralegal, etc.) but may NOT own or control it."
  }
];
