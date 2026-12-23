"use client";

import { FaRegStar } from "react-icons/fa6";
import { FaCirclePlay } from "react-icons/fa6";
import { LuClock3 } from "react-icons/lu";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import { formatDuration } from "@/components/FormatDuration";
import { getAudioDuration } from "@/components/AudioDuration";
import SearchBar from "@/components/SearchBar";
import Sidebar from "@/components/Sidebar";

export default function ForYou() {
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState([]);
  const [loading, setLoading] = useState(true);

  function formatSelectedDuration(seconds) {
    if (seconds === null || !Number.isFinite(seconds)) {
      return "-- min -- secs";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes} min ${String(remainingSeconds).padStart(2, "0")} secs`;
  };

  async function addAudioDuration(books) {
    return Promise.all(books.map(async (book) => {
      const duration = await getAudioDuration(book.audioLink);
      return {
        ...book,
        duration,
      };
    }))
  };

  useEffect(() => {
    async function fetchBooks() {
      setLoading(true);

      const [selectedData, recommendedData, suggestedData] = await Promise.all([
        axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected`),
        axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended`),
        axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested`)
      ]);

      const selectedWithDuration = await addAudioDuration(
        selectedData.data
      );
      const recommendedWithDuration = await addAudioDuration(
        recommendedData.data
      );
      const suggestedWithDuration = await addAudioDuration(
        suggestedData.data
      );

      setSelectedBook(selectedWithDuration);
      setRecommendedBooks(recommendedWithDuration);
      setSuggestedBooks(suggestedWithDuration);

      setLoading(false);
    }
    fetchBooks();
  }, []);

  return (
    <main>
      <div className="wrapper">
        <SearchBar />
        <Sidebar />
        <div className="row">
          <div className="container">
            <div className="for-you__wrapper">
              <div className="for-you__title">Selected Just For You</div>
              {loading ? (
                <div className="selected__book">
                  <div className="selected__book--sub-title-skeleton"></div>
                  <div className="selected__book--line"></div>
                  <div className="selected__book--content">
                    <div className="book__image--wrapper">
                      <div className="book__image-skeleton"></div>
                    </div>
                    <div className="selected__book--text">
                      <div className="selected__book--title-skeleton"></div>
                      <div className="selected__book--author-skeleton"></div>
                      <div className="selected__book--duration-wrapper">
                        <FaCirclePlay     className="selected__book--duration-icon" />
                        <div className="selected__book--duration-skeleton"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                selectedBook.map((book) => (
                  <Link className="selected__book" href={`/book/${book.id}`} key={book.id}>
                    <div className="selected__book--sub-title">
                      {book.subTitle}
                    </div>
                    <div className="selected__book--line"></div>
                    <div className="selected__book--content">
                      <figure className="book__image--wrapper">
                        <img className="book__image" src={book.imageLink} alt="book" />
                      </figure>
                      <div className="selected__book--text">
                        <div className="selected__book--title">{book.title}</div>
                        <div className="selected__book--author">{book.author}</div>
                        <div className="selected__book--duration-wrapper">
                          <FaCirclePlay     className="selected__book--duration-icon" />
                          <div className="selected__book--duration">{formatSelectedDuration(book.duration)}</div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              )}
              <section className="recommended">
                <div className="for-you__title">Recommended For You</div>
                <div className="for-you__sub-title">We think you'll like these</div>
                <div className="for-you__recommended--books">
                  {loading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <div className="for-you__recommended--books-link" key={index}>
                        <div className="book__image--wrapper">
                          <div className="book__image-skeleton"></div>
                        </div>
                        <div className="recommended__book--title-skeleton"></div>
                        <div className="recommended__book--author-skeleton"></div>
                        <div className="recommended__book--sub-title-skeleton"></div>
                        <div className="recommended__book--details-wrapper">
                          <div className="recommended__book--details">
                            <LuClock3 className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    recommendedBooks.slice(0, 5).map((book) => (
                      <Link className="for-you__recommended--books-link" href={`/book/${book.id}`} key={book.id}>
                        {book.subscriptionRequired && (
                          <div className="book__subscription">Premium</div>
                        )}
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
                              {formatDuration(book.duration)}
                            </div>
                          </div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text">
                              {book.averageRating}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </section>
              <section className="suggested">
                <div className="for-you__title">Suggested Books</div>
                <div className="for-you__sub-title">Browse these books</div>
                <div className="for-you__recommended--books">
                  {loading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <div className="for-you__recommended--books-link" key={index}>
                        <div className="book__image--wrapper">
                          <div className="book__image-skeleton"></div>
                        </div>
                        <div className="recommended__book--title-skeleton"></div>
                        <div className="recommended__book--author-skeleton"></div>
                        <div className="recommended__book--sub-title-skeleton"></div>
                        <div className="recommended__book--details-wrapper">
                          <div className="recommended__book--details">
                            <LuClock3 className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    suggestedBooks.slice(0, 5).map((book) => (
                      <Link className="for-you__recommended--books-link" href={`/book/${book.id}`} key={book.id}>
                        {book.subscriptionRequired && (
                          <div className="book__subscription">Premium</div>
                        )}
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
                              {formatDuration(book.duration)}
                            </div>
                          </div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />

                            <div className="recommened__book--details-text">
                              {book.averageRating}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div> 
    </main>
  );
};