import React, { createContext, useContext, useState, useEffect } from 'react';

const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('sf_bookmarks');
    return saved ? JSON.parse(saved) : [
      { id: 'crs_1', type: 'course', title: 'Full-Stack Web Development with React & Node.js', category: 'Web Development' },
      { id: 'int_1', type: 'internship', title: 'Software Development Engineer Intern at Stripe India', category: 'Internship' },
      { id: 'api_1', type: 'api', title: 'Google Gemini Pro AI API', category: 'LLM' },
      { id: 'prob_1', type: 'coding', title: 'Two Sum', category: 'Arrays' },
      { id: 'gate_1', type: 'gate', title: 'Process Synchronization - GATE 2024', category: 'Operating Systems' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('sf_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const isBookmarked = (id) => {
    return bookmarks.some((item) => item.id === id);
  };

  const toggleBookmark = (item) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === item.id)) {
        return prev.filter((b) => b.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        isBookmarked,
        toggleBookmark,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  return useContext(BookmarkContext);
}
