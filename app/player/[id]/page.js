"use client"

import { FaMagnifyingGlass, FaPlay, FaRegCirclePlay } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { IoBookmarkOutline } from "react-icons/io5";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import Link from "next/link";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaRegPauseCircle } from "react-icons/fa";
import { useParams } from "next/navigation";
import { GoGear } from "react-icons/go";
import { TbRewindBackward10, TbRewindForward10 } from "react-icons/tb";
import { IoMdPlay } from "react-icons/io";

export default function Player() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const { id } = useParams();

  useEffect(() => {
    async function getBook(id) {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`);

      setSelectedBook(data.data);
    };

    getBook(id);
  }, [id])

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
                <div className="sidebar__link--line active--tab"></div>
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
              <Link className="sidebar__link--wrapper" href="/settings">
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
        <div className="summary">
          <div className="audio__book--summary">
            <div className="audio__book--summary-title">Can't Hurt Me</div>
            <div className="audio__book--summary-text">
              Here is where the book summary will go.
            </div>
          </div>
          <div className="audio__wrapper">
            <audio src="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Faudios%2Fhow-to-talk-to-anyone.mp3?alt=media&token=30173e56-fbe6-4162-8184-64d24dc480ac"></audio>
            <div className="audio__track--wrapper">
              <figure className="audio__track--image-mask">
                <figure className="book__image-wrapper">
                  <img className="book__image" src="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Fimages%2Fhow-to-talk-to-anyone.png?alt=media&token=48f77463-a093-42b4-8f1f-82fa4edd044c" />
                </figure>
              </figure>
              <div className="audio__track--details-wrapper">
                <div className="audio__track--title">How to Talk to Anyone</div>
                <div className="audio__track--author">Leil Lowndes</div>
              </div>
            </div>
            <div className="audio__controls--wrapper">
              <div className="audio__controls">
                <button className="audio__controls--btn">
                  <TbRewindBackward10 className="audio__controls--icon" />
                </button>
                <button className="audio__controls--btn audio__controls--btn-play" onClick={() => setAudioPlaying()}>
                  {audioPlaying ? (
                    <FaRegPauseCircle className="audio__controls--play-icon" />
                  ) : (
                    <IoMdPlay className="audio__controls--play-icon" />
                  )}
                </button>
                <button className="audio__controls--btn">
                  <TbRewindForward10  className="audio__controls--icon" />
                </button>
              </div>
            </div>
            <div className="audio__progress--wrapper">
              <div className="audio__time">00:00</div>
              <input className="audio__progress--bar" type="range" value="0" />
              <div className="audio__time">03:22</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};