"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { FaRegClock, FaRegStar } from "react-icons/fa6";
import { HiOutlineLightBulb } from "react-icons/hi";
import { HiOutlineMicrophone } from "react-icons/hi2";
import { LuBookOpenText } from "react-icons/lu";
import { useParams } from "next/navigation";
import Link from "next/link";
import { doc, setDoc, deleteDoc, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import { formatDuration } from "@/components/FormatDuration";
import { getAudioDuration } from "@/components/AudioDuration";
import SearchBar from "@/components/SearchBar";
import Sidebar from "@/components/Sidebar";

export default function BookId() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addToLibrary, setAddToLibrary] = useState(false);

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
        await deleteDoc(bookRef);
      } else {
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
        <SearchBar />
        <Sidebar />
        <div className="row">
          <div className="container">
           {loading ? (
            <div className="inner__wrapper">
              <div className="inner__book--img-wrapper">
                <div className="inner__book--image-wrapper">
                  <div className="book__image-skeleton"></div>
                </div>
              </div>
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
            </div>
           ) : (
            selectedBook && (
              <div className="inner__wrapper">
                <div className="inner__book--img-wrapper">
                  <figure className="inner__book--image-wrapper">
                    <img className="book__image" src={selectedBook.imageLink} />
                  </figure>
                </div>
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
              </div>
            )
           )}
          </div>
        </div>
      </div>
    </main>
  );
};