"use client";

import { FaMagnifyingGlass, FaRegStar } from "react-icons/fa6";
import { CiBookmark } from "react-icons/ci";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import { GoGear } from "react-icons/go";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { FiLogOut } from "react-icons/fi";
import { FaCirclePlay } from "react-icons/fa6";
import { LuClock3 } from "react-icons/lu";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function ForYou() {
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);


  const router = useRouter();

  useEffect(() => {
    async function recommendedBooks() {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended`);
      setRecommendedBooks(data.data);
    };
    recommendedBooks();

    async function suggestedBooks() {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested`);
      setSuggestedBooks(data.data);
    };
    suggestedBooks();
  }, []);

  async function handleLogout() {
      try {
        await signOut(auth);

        router.push("/");

      } catch (error) {
        console.error("Logout error:", error);
      }
    }

  return (
    <main>
      <div className="wrapper">
        <nav className="search__bar">
          <div className="search__wrapper">
            <div className="search__empty"></div>
            <div className="search__content">
              <div className="search">
                <div className="search__input--wrapper">
                  <input
                    className="search__input"
                    placeholder="Search through books"
                    type="text"
                  />
                  <button className="search__icon">
                    <FaMagnifyingGlass />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="sidebar">
          <div className="sidebar__logo">
            <img className="sidebar__img" alt="logo" src="logo.png" />
          </div>
          <div className="sidebar__wrapper">
            <div className="sidebar__top">
              <a className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line active--tab"></div>
                <div className="sidebar__icon--wrapper">
                  <PiHouseLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">For you</div>
              </a>
              <a className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <CiBookmark className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">My Library</div>
              </a>
              <a className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <RiBallPenLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Highlights</div>
              </a>
              <a className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <FaMagnifyingGlass className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Search</div>
              </a>
            </div>
            <div className="sidebar__bottom">
              <a className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <GoGear className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Settings</div>
              </a>
              <a className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <HiOutlineQuestionMarkCircle className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Help & Support</div>
              </a>
              <a 
                className="sidebar__link--wrapper" 
                href="#" 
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
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="container">
            <div className="for-you__wrapper">
              <div className="for-you__title">Selected Just For You</div>
              <a className="selected__book" href="">
                <div className="selected__book--sub-title">
                  How Constant Innovation Creates Radically Successful Businesses
                </div>
                <div className="selected__book--line"></div>
                <div className="selected__book--content">
                  <figure className="book__image--wrapper">
                    <img className="book__image" src="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Fimages%2Fthe-lean-startup.png?alt=media&token=087bb342-71d9-4c07-8b0d-4dd1f06a5aa2" alt="book" />
                  </figure>
                  <div className="selected__book--text">
                    <div className="selected__book--title">The Lean Startup</div>
                    <div className="selected__book--author">Eric Ries</div>
                    <div className="selected__book--duration-wrapper">
                      <FaCirclePlay     className="selected__book--duration-icon" />
                      <div className="selected__book--duration">3 min 23 secs</div>
                    </div>
                  </div>
                </div>
              </a>
              <section className="recommended">
                <div className="for-you__title">Recommended For You</div>
                <div className="for-you__sub-title">We think you'll like these</div>
                <div className="for-you__recommended--books">
                  {recommendedBooks.slice(0, 5).map((book) => (
                    <a className="for-you__recommended--books-link" href="/" key={book.id}>
                      <figure className="book__image--wrapper">
                        <img className="book__image" src={book.imageLink} alt="book" />
                      </figure>
                      <div className="recommended__book--title">
                        {book.title}
                      </div>
                      <div className="recommended__book--author">
                        {book.author}
                      </div>
                      <div className="recommended__book--sub-title">
                        {book.subTitle}
                      </div>
                      <div className="recommended__book--details-wrapper">
                        <div className="recommended__book--details">
                          <LuClock3 className="recommended__book--details-icon" />
                          <div className="recommened__book--details-text">
                            03:24
                          </div>
                        </div>
                        <div className="recommended__book--details">
                          <FaRegStar className="recommended__book--details-icon" />
                          <div className="recommened__book--details-text">
                            {book.averageRating}
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
              <section className="suggested">
                <div className="for-you__title">Suggested Books</div>
                <div className="for-you__sub-title">Browse these books</div>
                <div className="for-you__recommended--books">
                  {suggestedBooks.slice(0, 5).map((book) => (
                    <a className="for-you__recommended--books-link" href="/" key={book.id}>
                      <figure className="book__image--wrapper">
                        <img className="book__image" src={book.imageLink} alt="book" />
                      </figure>
                      <div className="recommended__book--title">
                        {book.title}
                      </div>
                      <div className="recommended__book--author">
                        {book.author}
                      </div>
                      <div className="recommended__book--sub-title">
                        {book.subTitle}
                      </div>
                      <div className="recommended__book--details-wrapper">
                        <div className="recommended__book--details">
                          <LuClock3 className="recommended__book--details-icon" />
                          <div className="recommened__book--details-text">
                            03:24
                          </div>
                        </div>
                        <div className="recommended__book--details">
                          <FaRegStar className="recommended__book--details-icon" />

                          <div className="recommened__book--details-text">
                            {book.averageRating}
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div> 
    </main>
  );
};