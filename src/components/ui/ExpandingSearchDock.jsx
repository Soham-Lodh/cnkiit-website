"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ExpandingSearchDock({
  onSearch,
  onQueryChange,
  value,
  placeholder = "Search...",
  ariaLabel = "Search",
  defaultExpanded = false,
  expandedWidth = 300,
  inputType = "search",
  className = "",
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [internalQuery, setInternalQuery] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const restore = useRef(false);

  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  const setQuery = (next) => {
    if (!isControlled) setInternalQuery(next);
    if (onQueryChange) onQueryChange(next);
  };

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCollapse = () => {
    if (!defaultExpanded) {
      restore.current = true;
      setIsExpanded(false);
    }
    setQuery("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch && query) {
      onSearch(query);
    }
  };

  useEffect(() => {
    if (!isExpanded || defaultExpanded) return;
    const onPointerDown = (e) => {
      if (
        !inputRef.current?.value &&
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isExpanded, defaultExpanded]);

  return (
    <div ref={containerRef} className={`searchDock ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {!isExpanded ? (
          <motion.button
            key="icon"
            ref={(node) => {
              if (node && restore.current) {
                restore.current = false;
                node.focus({ preventScroll: true });
              }
            }}
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleExpand}
            aria-label={ariaLabel}
            className="searchDockTrigger"
          >
            <Search size={19} strokeWidth={2.2} aria-hidden="true" />
          </motion.button>
        ) : (
          <motion.form
            key="input"
            initial={{ width: 48, opacity: 0 }}
            animate={{ width: expandedWidth, opacity: 1 }}
            exit={{ width: 48, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            onSubmit={handleSubmit}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                handleCollapse();
              }
            }}
            className="searchDockForm"
            role="search"
          >
            <motion.div
              initial={{ backdropFilter: "blur(0px)" }}
              animate={{ backdropFilter: "blur(12px)" }}
              className="searchDockField"
            >
              <div className="searchDockIcon" aria-hidden="true">
                <Search size={15} strokeWidth={2.2} />
              </div>
              <input
                autoFocus={!defaultExpanded}
                ref={inputRef}
                type={inputType}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                className="searchDockInput"
              />
              {(query || !defaultExpanded) && (
                <motion.button
                  type="button"
                  onClick={handleCollapse}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={query ? "Clear search" : "Close search"}
                  className="searchDockClose"
                >
                  <X size={14} strokeWidth={2.4} aria-hidden="true" />
                </motion.button>
              )}
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ExpandingSearchDock;
