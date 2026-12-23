"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { FaMagnifyingGlass, FaRegClock, FaRegStar } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { GoGear } from "react-icons/go";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiOutlineMicrophone, HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { LuBookOpenText } from "react-icons/lu";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import { useParams } from "next/navigation";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { doc, setDoc, deleteDoc, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import { formatDuration } from "@/components/FormatDuration";
import { getAudioDuration } from "@/components/AudioDuration";

export default function BookId() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addToLibrary, setAddToLibrary] = useState(false);

  const router = useRouter();
  const { id } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    async function getBook(id) {
      try {
        const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`);

        const duration = await getAudioDuration(data.data.audioLink);

      setSelectedBook({
        ...data.data,
        duration,
      });

      } catch (error) {
        console.log("error retrieving book:", error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1000)
      }
    };
    
    if (id) {
      getBook(id);
    }
  }, [id]);

  useEffect(() => {
    if (!user || !id) return;

    const bookRef = doc(
      db,
      "users",
      user.uid,
      "library",
      String(id)
    );

    const unsubscribe = onSnapshot(bookRef, (snapshop) => {
      setAddToLibrary(snapshop.exists());
    });

    return () => unsubscribe();

  }, [user, id]);

  if (!selectedBook) {
    return <div>Book not found.</div>
  }

  async function handleLogout() {
    try {
      await signOut(auth);

      router.push("/");

    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  async function handleAddToLibrary() {
    if (!user) {
      alert("Please log in to save books.");
      return;
    }

    try {
      const bookRef = doc(
        db,
        "users",
        user.uid,
        "library",
        String(id)
      );

      if (addToLibrary) {
        // Remove book from library
        await deleteDoc(bookRef);
      } else {
        // Add book to library
        await setDoc(bookRef, {
          ...selectedBook,
          savedAt: serverTimestamp()
        });
      }
    } catch (error) {
      console.log("Error updating library:", error);
    }
  };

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
            <img className="sidebar__img" alt="logo" src="/logo.png" />
          </div>
          <div className="sidebar__wrapper">
            <div className="sidebar__top">
              <Link className="sidebar__link--wrapper" href="/for-you">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <PiHouseLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">For you</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="/my-library">
                <div className="sidebar__link--line"></div>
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
                <div className="sidebar__link--line"></div>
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
              </Link>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="container">
           {loading ? (
            <div className="inner__wrapper">
              <div className="inner__book">
                <div className="inner__book--title-skeleton"></div>
                <div className="inner__book--author-skeleton"></div>
                <div className="inner__book--sub-title-skeleton"></div>
                <div className="inner__book--wrapper">
                  <div className="inner__book--description-wrapper">
                    <div className="inner__book--description">
                      <FaRegStar className="inner__book--icon" />
                      <div className="inner__book-skeleton"></div>
                    </div>
                    <div className="inner__book--description">
                      <FaRegClock className="inner__book--icon" />
                      <div className="inner__book-skeleton"></div>
                    </div>
                    <div className="inner__book--description">
                      <HiOutlineMicrophone className="inner__book--icon" />
                      <div className="inner__book-skeleton"></div>
                    </div>
                    <div className="inner__book--description">
                      <HiOutlineLightBulb className="inner__book--icon" />
                      <div className="inner__book-skeleton"></div>
                    </div>
                  </div>
                </div>
                <div className="inner__book--read-wrapper">
                  <div className="inner__book--read-btn-skeleton"></div>
                  <div className="inner__book--read-btn-skeleton"></div>
                </div>
                <div className="inner__book--bookmark-skeleton"></div>
                <div className="inner__book--secondary-title-skeleton"></div>
                <div className="inner__book--tags-wrapper">
                  <div className="inner__book--tags-skeleton"></div>
                  <div className="inner__book--tags-skeleton"></div>
                </div>
                <div className="inner__book--book-description-skeleton"></div>
                <div className="inner__book--secondary-title-skeleton"></div>
                <div className="inner__book--author-description-skeleton"></div> 
              </div>
              <div className="inner__book--img-wrapper">
                <div className="inner__book--image-wrapper">
                  <div className="book__image-skeleton"></div>
                </div>
              </div>
            </div>
           ) : (
            selectedBook && (
              <div className="inner__wrapper">
                <div className="inner__book">
                  <div className="inner__book--title">
                    {selectedBook.title}
                  </div>
                  <div className="inner__book--author">{selectedBook.author}</div>
                  <div className="inner__book--sub-title">
                    {selectedBook.subTitle}
                  </div>
                  <div className="inner__book--wrapper">
                    <div className="inner__book--description-wrapper">
                      <div className="inner__book--description">
                          <FaRegStar className="inner__book--icon" />
                        <div className="inner__book--overall-rating">{selectedBook.averageRating}&nbsp;</div>
                        <div className="inner__book--total-rating">({selectedBook.totalRating}&nbsp;ratings)</div>
                      </div>
                      <div className="inner__book--description">
                          <FaRegClock className="inner__book--icon" />
                        <div className="inner__book--duration">{formatDuration(selectedBook.duration)}</div>
                      </div>
                      <div className="inner__book--description">
                          <HiOutlineMicrophone className="inner__book--icon" />
                        <div className="inner__book--type">{selectedBook.type}</div>
                      </div>
                      <div className="inner__book--description">
                          <HiOutlineLightBulb className="inner__book--icon" />
                        <div className="inner__book--key-ideas">{selectedBook.keyIdeas} Key ideas</div>
                      </div>
                    </div>
                  </div>
                  <div className="inner__book--read-wrapper">
                    <Link className="inner__book--read-btn" href={`/player/${selectedBook.id}`}>
                        <LuBookOpenText className="inner__book--read-icon" />
                      <div className="inner__book-read-text">Read</div>
                    </Link>
                    <Link className="inner__book--read-btn" href={`/player/${selectedBook.id}`}>
                        <HiOutlineMicrophone className="inner__book--read-icon" />
                      <div className="inner__book-read-text">Listen</div>
                    </Link>
                  </div>
                  <div 
                    className="inner__book--bookmark" 
                    onClick={handleAddToLibrary}
                  >
                    {addToLibrary ? (
                      <IoBookmark className="inner__book--bookmark-icon" />
                    ) : (
                      <IoBookmarkOutline className="inner__book--bookmark-icon" />
                    )}
                    <div className="inner__book--bookmark-text">
                      {addToLibrary
                        ? "Remove book from Library" 
                        : "Add book to Library"
                      }
                    </div>
                  </div>
                  <div className="inner__book--secondary-title">What's it about?</div>
                  <div className="inner__book--tags-wrapper">
                    <div className="inner__book--tags">{selectedBook.tags[0]}</div>
                    {selectedBook.tags[1] && (
                      <div className="inner__book--tags">{selectedBook.tags[1]}</div>
                    )}
                  </div>
                  <div className="inner__book--book-description">
                    {selectedBook.bookDescription}
                  </div>
                  <h2 className="inner__book--secondary-title">About the author</h2>
                  <div className="inner__book--author-description">
                    {selectedBook.authorDescription}
                  </div>
                </div>
                <div className="inner__book--img-wrapper">
                  <figure className="inner__book--image-wrapper">
                    <img className="book__image" src={selectedBook.imageLink} />
                  </figure>
                </div>
              </div>
            )
           )}
          </div>
        </div>
      </div>
    </main>
  );
};