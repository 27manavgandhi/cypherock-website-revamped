import { AffiliateCard } from './AffiliateFaqCard';
import AffiliateQuestions from './AffiliateFaq.json';

export const AffiliateMain = () => {
  return (
    <>
      <section className="affiliate-main__wrapper">
        <div className="affiliate-main__container">
          <div className="affiliate-main__text">
            <span>HODL Tech Pvt. Ltd.</span> ("Company", "we", "us", "our")
            manufactures and sells the Cypherock X1 hardware wallet. We hereby
            grant to approved third parties ("Affiliate", "you", "your",
            "yours") a limited, non-exclusive right to advertise and promote the
            Company's goods & services and to direct traffic to our website
            through graphical or textual HTML links (Referral Link).
          </div>

          <div className="affiliate-main__text">
            To enter the Program, the Affiliate acknowledges acceptance of the
            Program's Terms and Conditions by signing up for an Affiliate
            account at https://www.cypherock.com/affiliate/. After the signup,
            the Affiliate will receive a unique code alongside an email that
            contains a link that they can share containing the Affiliate Code.
          </div>
          <div className="affiliate-main__text">
            The Company will provide you with specific Referral Codes and Links
            to link products, pages, and other marketing content. The management
            of Links and Codes will be through Social Snowball - an affiliate
            management software. Social Snowball will provide you with login
            details so you can monitor and track purchases via your Links and
            Codes, and also manage your payout details ("Affiliate Dashboard",
            "dashboard")
          </div>

          <div className="affiliate-main__text">
            The Company will provide you with specific Referral Codes and Links
            to link products, pages, and other marketing content. The management
            of Links and Codes will be through Social Snowball - an affiliate
            management software. Social Snowball will provide you with login
            details so you can monitor and track purchases via your Links and
            Codes, and also manage your payout details ("Affiliate Dashboard",
            "dashboard")
          </div>
          <div className="affiliate-main__text">
            The Affiliate is entitled to the Affiliate Reward. The Affiliate
            shall have no claims to any additional compensation.
          </div>
          <div className="affiliate-main__text">
            The Company offers this affiliate program (the "Affiliate Program")
            through which an approved third party (the "Affiliate") may provide
            marketing services via the codes and links as provided by Company
            ("Codes" and "Links"), which will be placed by the Affiliate on
            their website, that can redirect towards the Company's website or
            such other website as designated by the Company (the "Site").
          </div>
          <div className="affiliate-main__text">
            By having (i) filled the relevant bank account details and (ii)
            signing up and agreeing to the Affiliate Conditions online, the
            Affiliate acknowledges and agrees that: (a) they fully understands
            the Affiliate Conditions; and (b) they agree to be bound by all of
            the Affiliate Conditions with immediate effect.
          </div>
          <div className="affiliate-main__text">
            This Agreement shall apply only to Affiliates who accept the Terms
            and Conditions. Only Affiliates who accept this Agreement may
            participate in the Program. If there is any disagreement with the
            terms mentioned in this agreement, the Affiliate may contact the
            Company via email and opt-out of the program. If the Affiliate
            chooses to opt-out of the Affiliate Program, their data - Name,
            Email, Code/Links and Bank Account Details will be removed from
            Social Snowball.
          </div>
          <div className="affiliate-main__text">
            The Affiliate Conditions shall be a binding agreement between the
            Affiliate and HOLD Tech Pvt. Ltd., and the Company reserves the
            right to update the Affiliate Conditions at any time. The Affiliate
            Conditions may be amended, changed, or updated by the Company at any
            time and the Company will notify the Affiliate of the subsequent
            versions of the Affiliate Conditions via online or email
            notification(s). Please note that after the effective date of any
            such amendments, changes, or updates, the Affiliate shall be deemed
            to have accepted any such subsequent amendments, changes, or
            updates, by continuing to participate in the Affiliate Program.
          </div>
          <div className="affiliate-main__text">
            Capitalized terms that are not defined in the Affiliate Conditions
            shall have the same meaning as in the Terms and Conditions.
          </div>
          <div className="affiliate-main__card">
            {AffiliateQuestions.map((question, index) => (
              <AffiliateCard question={question} key={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
