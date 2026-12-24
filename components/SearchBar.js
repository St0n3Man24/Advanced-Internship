"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoClose, IoMenu } from "react-icons/io5";
import { LuClock3 } from "react-icons/lu";
import { formatDuration } from "@/components/FormatDuration";
import { getAudioDuration } from "@/components/AudioDuration";

export default function SearchBar() {
  const [searchValue, setSearchValue] = useState("");
  const [searchBook, setSearchBook] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function searchBooks(search) {
    if (!search.trim()) {
      setSearchBook([]);
      return;
    }

    const data = await axios.get(
      `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(search)}`
    );

    const booksWithDuration = await Promise.all(
      data.data.map(async (book) => {
        const duration = await getAudioDuration(book.audioLink);

        return {
          ...book,
          duration,
        };
      })
    );

    setSearchBook(booksWithDuration);
  };

  function clearSearch() {
    setSearchValue("");
    setSearchBook([]);
  };

  function toggleSidebar() {
    setSidebarOpen((prev) => !prev);
  };

  function closeSidebar() {
    setSidebarOpen(false);
  };

  return (
    <nav className="search__bar">
      <div className="search__wrapper">
        <button 
          className="mobile__menu--btn" 
          type="button" 
          onClick={toggleSidebar} 
          aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {sidebarOpen ? <IoClose /> : <IoMenu />}
        </button>
        {sidebarOpen && (
          <div 
            className="sidebar__overlay" 
            onClick={closeSidebar}
           />
        )}
        <div 
          className={`mobile__sidebar ${sidebarOpen ? "mobile__sidebar--open" : ""}`}
          onClick={(e) => {
            if (e.target.closest("a")) {
              closeSidebar();
            }
          }}
        >
          <Sidebar variant="mobile" />
        </div>
        <div className="search__empty"></div>
        <div className="search__content">
          <div className="search">
            <div className="search__input--wrapper">
              <input
                className="search__input"
                placeholder="Search through books"
                type="text"
                value={searchValue}
                onChange={(e) => {
                  const value = e.target.value;

                  setSearchValue(value);
                  searchBooks(value);
                }}
              />

              <button
                className="search__icon"
                type="button"
                onClick={clearSearch}
              >
                {searchValue ? <IoClose /> : <FaMagnifyingGlass />}
              </button>
            </div>
          </div>
        </div>

        {searchValue.trim() && (
          <div className="search__books--wrapper">
            {searchBook.map((book) => (
              <Link
                className="search__book--link"
                href={`/book/${book.id}`}
                key={book.id}
                onClick={clearSearch}
              >
                <figure className="book__img--wrapper">
                  <img
                    className="book__img"
                    src={book.imageLink}
                    alt={book.title}
                  />
                </figure>

                <div className="book__description">
                  <div className="search__book--title">
                    {book.title}
                  </div>

                  <div className="search__book--author">
                    {book.author}
                  </div>

                  <div className="search__book--duration">
                    <div className="recommended__book--details">
                      <LuClock3 className="recommended__book--details-icon" />

                      <div className="recommended__book--details-text">
                        {formatDuration(book.duration)}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}