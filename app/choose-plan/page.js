"use client"

import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { GoGear } from "react-icons/go";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { IoBookmarkOutline, IoDocumentTextSharp } from "react-icons/io5";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine, RiPlantFill } from "react-icons/ri";
import { useRouter } from "next/navigation";
import { FaHandshake } from "react-icons/fa";
import { SlArrowDown } from "react-icons/sl";
import { useState } from "react";

export default function ChoosePlan({ pathname }) {
  const [plan, setPlan] = useState("yearly");
  const [showFaq, setShowFaq] = useState(false);

  const router = useRouter();

  async function handleLogout() {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <main>
      <div className="sidebar">
        <div className="sidebar__logo">
          <img className="sidebar__img" alt="logo" src="/logo.png" />
        </div>
        <div className="sidebar__wrapper">
          <div className="sidebar__top">
            <Link className="sidebar__link--wrapper" href="/for-you">
              <div className={`sidebar__link--line ${pathname === "/for-you" && "active--tab"}`}></div>
              <div className="sidebar__icon--wrapper">
                <PiHouseLine className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">For you</div>
            </Link>
            <Link className="sidebar__link--wrapper" href="/my-library">
              <div className={`sidebar__link--line ${pathname === "/my-library" && "active--tab"}`}></div>
              <div className="sidebar__icon--wrapper">
                <IoBookmarkOutline className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">My Library</div>
            </Link>
            <Link className="sidebar__link--wrapper" href="">
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <RiBallPenLine className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">Highlights</div>
            </Link>
            <Link className="sidebar__link--wrapper" href="">
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <FaMagnifyingGlass className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">Search</div>
            </Link>
          </div>
          <div className="sidebar__bottom">
            <Link className="sidebar__link--wrapper" href="/Settings">
              <div className={`sidebar__link--line ${pathname === "/Settings" && "active--tab"}`}></div>
              <div className="sidebar__icon--wrapper">
                <GoGear className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">Settings</div>
            </Link>
            <Link className="sidebar__link--wrapper" href="">
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <HiOutlineQuestionMarkCircle className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">Help & Support</div>
            </Link>
            <Link 
              className="sidebar__link--wrapper" 
              href="/" 
              onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}
            >
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <FiLogOut className="sidebar__icon" />
              </div>
              <div className="sidebar__link--text">Logout</div>
            </Link>
          </div>
        </div>
      </div>
      <div className="plan">
        <div className="plan__header--wrapper">
          <div className="plan__header">
            <div className="plan__title">
              Get unlimited access to many amazing books to read
            </div>
            <div className="plan__sub-title">
              Turn ordinary moments into amazing learning opportunities
            </div>
            <figure className="plan__img--mask">
              <img className="plan__img" alt="pricing" src="/pricing-top.png" />
            </figure>
          </div>
        </div>
        <div className="row">
          <div className="container">
            <div className="plan__features--wrapper">
              <div className="plan__features">
                <figure className="plan__features--icon-wrapper">
                  <IoDocumentTextSharp className="plan__feature--icon" />
                </figure>
                <div className="plan__features--text">
                  <b>Key ideas in a few minutes</b> with many books to read
                </div>
              </div>
              <div className="plan__features">
                <figure className="plan__features--icon-wrapper">
                  <RiPlantFill className="plan__feature--icon" />
                </figure>
                <div className="plan__features--text">
                  <b>3 million</b> people growing with Summarist everyday
                </div>
              </div>
              <div className="plan__features">
                <figure className="plan__features--icon-wrapper">
                  <FaHandshake className="plan__feature--icon" />
                </figure>
                <div className="plan__features--text">
                  <b>Precise recommendations</b> collections curated by experts
                </div>
              </div>
            </div>
            <div className="section__title">Choose the plan that fits you</div>
            <div className={`plan__card ${plan === "yearly" && "plan__card--active"}`} onClick={() => setPlan("yearly")}>
              <div className="plan__card--circle">
                {plan === "yearly" && <div className="plan__card--dot"></div>}
              </div>
              <div className="plan__card--content">
                <div className="plan__card--title">Premium Plus Yearly</div>
                <div className="plan__card--price">$99.99/yr</div>
                <div className="plan__card--text">7-day free trial included</div>
              </div>
            </div>
            <div className="plan__card--separator">
              <div className="plan__separator">or</div>
            </div>
            <div className={`plan__card ${plan === "monthly" && "plan__card--active"}`} onClick={() => setPlan("monthly")}>
              <div className="plan__card--circle">
                {plan === "monthly" && <div className="plan__card--dot"></div>}
              </div>
              <div className="plan__card--content">
                <div className="plan__card--title">Premium Monthly</div>
                <div className="plan__card--price">$9.99/mo</div>
                <div className="plan__card--text">No trial included</div>
              </div>
            </div>
            <div className="plan__card--btn">
              <span className="plan__btn--wrapper">
                <button className="plan__btn btn">
                  <span>{plan === "monthly" ? "Start your first month" : "Start your free 7-day trial"}</span>
                </button>
              </span>
              <div className="plan__disclaimer">
                {plan === "monthly" ? "30-day money back guarantee, no questions asked." : "Cancel your trial at any time before it ends, and you won't be charged."}
              </div>
            </div>
            <div className="plan__faq--wrapper">
              <div className="accordion__card" onClick={() => setShowFaq(showFaq === "first" ? false: "first")}>
                <div className="accordion__header">
                  <div className="accordion__title">How does the free 7-day trial work?</div>
                  <SlArrowDown className={`accordion__icon ${showFaq === "first" && "accordion__icon--rotate"}`} />
                </div>
                <div className={`collapse ${showFaq === "first" && "show"}`}>
                  <div className="accordion__body">
                    Begin your complimentary 7-day trial with a Summarist annual membership. You are under no obligation to continue your subscription, and you will only be billed when the trial period expires. With Premium access, you can learn at your won pace and as frequently as you desire, and you may terminate your subscription prior to the conclusion of the 7-day free trial.
                  </div>
                </div>
              </div>
              <div className="accordion__card" onClick={() => setShowFaq(showFaq === "second" ? false: "second")}>
                <div className="accordion__header">
                  <div className="accordion__title">
                    Can I switch subscriptions from monthly to yearly, or yearly to monthly?</div>
                  <SlArrowDown className={`accordion__icon ${showFaq === "second" && "accordion__icon--rotate"}`} />
                </div>
                <div className={`collapse ${showFaq === "second" && "show"}`}>
                  <div className="accordion__body">
                    While an annual plan is active, it is not feasible to switch to a monthly plan. However, once the current month ends, transitioning from a monthly plan to an annual plan is an option.
                  </div>
                </div>
              </div>
              <div className="accordion__card" onClick={() => setShowFaq(showFaq === "third" ? false: "third")}>
                <div className="accordion__header">
                  <div className="accordion__title">What's included in the Premium plan?</div>
                  <SlArrowDown className={`accordion__icon ${showFaq === "third" && "accordion__icon--rotate"}`} />
                </div>
                <div className={`collapse ${showFaq === "third" && "show"}`}>
                  <div className="accordion__body">
                    Premium membership provides you with the ultimate Summarist experience, including unrestricted entry to many best-selling books with high-quality audio, the ability to download titles for offline reading, and the option to send your reads to your Kindle.
                  </div>
                </div>
              </div>
              <div className="accordion__card" onClick={() => setShowFaq(showFaq === "fourth" ? false: "fourth")}>
                <div className="accordion__header">
                  <div className="accordion__title">Can I cancel during my trial or subscription?</div>
                  <SlArrowDown className={`accordion__icon ${showFaq === "fourth" && "accordion__icon--rotate"}`} />
                </div>
                <div className={`collapse ${showFaq === "fourth" && "show"}`}>
                  <div className="accordion__body">
                    You will not be charged if you cancel your trial before its conclusion. While you will not have complete access to the entire Summarist library, you can still expand your knowledge with one curated book per day.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="footer">
          <div className="container">
            <div className="row">
              <div className="footer__top--wrapper">
                <div className="footer__block">
                  <div className="footer__link--title">Action</div>
                  <div className="footer__link--body">
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Summarist Magazine</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Cancel Subscription</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Help</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Contact us</a>
                    </div>
                  </div>
                </div>
                <div className="footer__block">
                  <div className="footer__link--title">Useful Links</div>
                  <div className="footer__link--body">
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Pricing</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Summarist Business</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Gift Cards</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Authors & Publishers</a>
                    </div>
                  </div>
                </div>
                <div className="footer__block">
                  <div className="footer__link--title">Company</div>
                  <div className="footer__link--body">
                    <div className="footer__link--wrapper">
                      <a className="footer__link">About</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Career</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Partners</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Code of Conduct</a>
                    </div>
                  </div>
                </div>
                <div className="footer__block">
                  <div className="footer__link--title">Other</div>
                  <div className="footer__link--body">
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Sitemap</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Legal Notice</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Terms of Service</a>
                    </div>
                    <div className="footer__link--wrapper">
                      <a className="footer__link">Privacy Policies</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="footer__copyright--wrapper">
                <div className="footer__copyright">Copyright &copy; 2026 Summarist</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};