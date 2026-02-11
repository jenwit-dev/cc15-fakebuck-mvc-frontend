import { useState, useEffect, useRef } from "react";

export function useDropdown() {
  // Custom hook logic for dropdown functionality
  const [isOpen, setIsOpen] = useState(false);

  const dropDownEl = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      // Since we use conditional rendering for the dropdown menu to appear to allow only the post's owner to delete
      // use-dropdown.js:11 Uncaught TypeError: Cannot read properties of null (reading 'contains')
      // at HTMLDocument.handleClickOutside (use-dropdown.js:11:31)
      // console.log(dropDownEl);
      // therefore, we use optional chaining (?.)
      if (!dropDownEl.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return { isOpen, setIsOpen, dropDownEl };
}
