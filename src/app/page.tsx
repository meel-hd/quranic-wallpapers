"use client"

import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import axios from "axios";
import { Images, Loader2 } from "lucide-react";

export default function Home() {

  // Theme
  const [isDark, setIsDark] = useState(true);
  function toggleTheme() {
    setIsDark(!isDark);
    if (document.body) {
      document.body.classList.toggle("dark");
    }
  };

  // Verse Search
  const [verseSearchInput, setVerseSearchInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<string | undefined>();
  function searchForVerse() {
    setIsSearching(true);
    setSearchResult(undefined);
    axios.get("/api/verses?verse=" + verseSearchInput)
      .then(res => {
        setSearchResult(res.data?.textUthmani || "Not found");
      }).catch(e => {
        console.error(e);
      })
      .finally(() => {
        setIsSearching(false);
      });
  };

  // Image Search
  const [imageSearchInput, setImageSearchInput] = useState("");
  const [isImageSearching, setIsImageSearching] = useState(false);
  const [imageSearchResult, setImageSearchResult] = useState<string[]>([]);
  function searchForImage() {
    setIsImageSearching(true);
    setImageSearchResult([]);
    axios.get("api/images?keyword=" + imageSearchInput)
      .then(res => {
        setImageSearchResult(JSON.parse(res.data));
      }).catch(e => {
        console.log(e)
      })
      .finally(() => {
        setIsImageSearching(false);
      });
  };

  // Rendering: Now only basic HTML
  const [selected, setSelected] = useState<string | undefined>();
  function select(url: string) {
    setSelected(url);
  };

  const COLORS = [
    "#FFFFFF", // white
    "#000000", // black
    "#FF0000", // red
    "#00FF00", // green
    "#0000FF", // blue
    "#FFFF00", // yellow
    "#FF00FF", // magenta
    "#00FFFF", // cyan
    "#808080", // gray
    "#FFA500"  // orange
  ];

  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [bgBlur, setBgBlur] = useState(10);

  return (
    <div className="min-h-screen w-full pt-2 bg-zinc-50 font-sans dark:bg-[#111111]">
      <Navbar isDark={isDark} switchTheme={toggleTheme} />
      <main className="flex flex-col md:flex-row max-w-7xl mx-auto h-[90vh] mt-2 gap-2 p-2 md:p-0">
        <div
          className="relative w-full md:w-2/4 lg:w-3/4 bg-gray-400/20 aspect-video px-4 py-2 shadow-sm rounded-xl bg-center bg-cover bg-no-repeat flex justify-center items-center"
          style={{
            backgroundImage: select !== undefined ? `url(${selected})` : "",
          }}
        >
          <div
            className="absolute top-0 left-0 w-full h-full rounded-xl z-10"
            style={{ backdropFilter: `blur(${bgBlur}px)` }}
          />
          {searchResult !== "Not found" &&
            <p
              className="text-xl text-center max-w-2/3 text-shadow-black z-20"
              style={{ color: selectedColor }}
            >
              {searchResult}
            </p>
          }
        </div>
        <div className="w-full lg:w-1/4 px-4 py-2 shadow-sm rounded-xl overflow-y-auto">
          <h2 className="text-lg font-semibold m-2">Verse</h2>
          <div className="flex items-center justify-center gap-2">
            <Input
              placeholder="Enter verse key eg: 2:180"
              value={verseSearchInput}
              onChange={e => {
                setVerseSearchInput(e.target.value.trim())
              }}
            />

            <Button
              disabled={isSearching || !verseSearchInput.trim()}
              onClick={searchForVerse}
              className="mx-auto relative right-0"
            >
              {isSearching ? <Loader2 size={24} className="animate-spin" /> : "Search"}
            </Button>
          </div>
          {searchResult &&
            <div className="text-lg text-center bg-gray-500/20 rounded-lg mt-2 p-4">
              {searchResult}
            </div>
          }


          <h2 className="text-lg font-semibold m-2 mt-4">Background</h2>
          <div className="flex items-center justify-center gap-2">
            <Input
              placeholder="Enter keyword, eg: forest"
              value={imageSearchInput}
              onChange={e => {
                setImageSearchInput(e.target.value)
              }}
            />

            <Button
              disabled={isImageSearching || !imageSearchInput.trim()}
              onClick={searchForImage}
              className="mx-auto relative right-0"
            >
              {isImageSearching ?
                <Loader2 size={24} className="animate-spin" /> :
                "Search"
              }
            </Button>
          </div>
          {imageSearchResult?.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-2 max-h-[30vh] overflow-y-auto">
              {imageSearchResult.map((url, i) => (
                <div
                  onClick={() => select(url)}
                  key={i}
                  className="relative w-full aspect-video rounded-lg overflow-hidden cursor-pointer  border-blue-700"
                  style={{ borderWidth: selected == url ? "2px" : "0px" }}
                >
                  <img
                    src={url}
                    alt={`Result ${i}`}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
          <h2 className="text-lg font-semibold m-2 mt-4">Background Blur</h2>
          <Input
            type="range"
            min={0}
            max={100}
            value={bgBlur}
            step={1}
            onChange={e => setBgBlur(parseInt(e.target.value))}
          />
          <h2 className="text-lg font-semibold m-2 mt-4">Verse Color</h2>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-full overflow-x-auto">
            {COLORS.map(color => {
              return <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className="w-7 h-7 rounded-full border-blue-700"
                style={{
                  borderWidth: color == selectedColor ? "2px" : "0px",
                  backgroundColor: color,
                }}
              />
            })}
          </div>
          <p className="text-xs  mt-4">For demo purposes only! Images provided by Unsplash.</p>
        </div>
      </main>
    </div>
  );
}
