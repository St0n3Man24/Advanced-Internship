"use client"

import { FaMagnifyingGlass } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { IoBookmarkOutline } from "react-icons/io5";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import Link from "next/link";
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { FaRegPauseCircle } from "react-icons/fa";
import { useParams } from "next/navigation";
import { GoGear } from "react-icons/go";
import { TbRewindBackward10, TbRewindForward10 } from "react-icons/tb";
import { IoMdPlay } from "react-icons/io";
import { useAuth } from "@/components/AuthProvider";
import { db } from "@/lib/firebase";
import { doc, setDoc, serverTimestamp} from "firebase/firestore";
import { ImSpinner } from "react-icons/im";

export default function Player() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(true);

  const audioRef = useRef(null);
  const { id } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    setLoading(true);
    async function getBook(id) {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`);

      setSelectedBook(data.data);
    };

    setTimeout(() => {
      getBook(id);
      setLoading(false);
    }, 1000)
  }, [id])

  async function handleAudioEnded() {
    setAudioPlaying(false);
    if (!user || !selectedBook) return;
    try {
      await setDoc(doc(db, "users", user.uid, "finished", id), {
        ...selectedBook,
        id: id,
        finishedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error saving finished book:", error);
    }
  };

  function handlePlayPause() {
    if (audioPlaying) {
      audioRef.current.pause();
      setAudioPlaying(false);
    } else {
      audioRef.current.play();
      setAudioPlaying(true);
    }
  };

  function handleProgressChange(e) {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  function formatTime(time) {
    if (!Number.isFinite(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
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
        {loading ? (
          <div className="summary">
            <div className="spinner-wrapper">
              <ImSpinner className="spinner-icon" />
            </div>
            <div className="audio__wrapper">
              <div className="audio__track--wrapper">
                <div className="audio__track--image-mask">
                  <div className="book__image-wrapper">
                    <div className="book__img-skeleton"></div>
                  </div>
                </div>
                <div className="audio__track--details-wrapper">
                  <div className="audio__track--title-skeleton"></div>
                  <div className="audio__track--author-skeleton"></div>
                </div>
              </div>
              <div className="audio__controls--wrapper">
                <div className="audio__controls">
                  <div className="audio__controls--btn">
                    <TbRewindBackward10 className="audio__controls--icon" />
                  </div>
                  <div className="audio__controls--btn audio__controls--btn-play">
                    <IoMdPlay className="audio__controls--play-icon" />
                  </div>
                  <div className="audio__controls--btn">
                    <TbRewindForward10  className="audio__controls--icon" />
                  </div>
                </div>
              </div>
              <div className="audio__progress--wrapper">
                <div className="audio__time">{formatTime(currentTime)}</div>
                <input 
                  className="audio__progress--bar" type="range" 
                  max={duration || 0} 
                  style={{
                    background: `linear-gradient(to right, #2bd97c ${
                      duration ? (currentTime / duration) * 100 : 0
                    }%, #6d787d ${
                      duration ? (currentTime / duration) * 100 : 0
                    }%)`
                  }} 
                />
                <div className="audio__time">{formatTime(duration)}</div>
              </div>
            </div>
          </div>
        ) : (
          selectedBook && (
            <div className="summary">
              <div className="audio__book--summary">
                <div className="audio__book--summary-title">{selectedBook.title}</div>
                <div className="audio__book--summary-text">
                  {selectedBook.summary}
                </div>
              </div>
              <div className="audio__wrapper">
                <audio 
                  src={selectedBook.audioLink} 
                  ref={audioRef} 
                  onPlay={() => setAudioPlaying(true)}
                  onPause={() => setAudioPlaying(false)}
                  onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)} 
                  onLoadedMetadata={(e) => setDuration(e.target.duration)}
                  onEnded={handleAudioEnded} 
                />
                <div className="audio__track--wrapper">
                  <figure className="audio__track--image-mask">
                    <figure className="book__image-wrapper">
                      <img className="book__image" src={selectedBook.imageLink} />
                    </figure>
                  </figure>
                  <div className="audio__track--details-wrapper">
                    <div className="audio__track--title">{selectedBook.title}</div>
                    <div className="audio__track--author">{selectedBook.author}</div>
                  </div>
                </div>
                <div className="audio__controls--wrapper">
                  <div className="audio__controls">
                    <button className="audio__controls--btn">
                      <TbRewindBackward10 className="audio__controls--icon" />
                    </button>
                    <button className="audio__controls--btn audio__controls--btn-play" onClick={handlePlayPause}>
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
                  <div className="audio__time">{formatTime(currentTime)}</div>
                  <input 
                    className="audio__progress--bar" type="range" 
                    min="0" 
                    max={duration || 0} 
                    step="1" 
                    value={currentTime} 
                    onChange={handleProgressChange} 
                    style={{
                      background: `linear-gradient(to right, #2bd97c ${
                        duration ? (currentTime / duration) * 100 : 0
                      }%, #6d787d ${
                        duration ? (currentTime / duration) * 100 : 0
                      }%)`
                    }} 
                  />
                  <div className="audio__time">{formatTime(duration)}</div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </main>
  );
};