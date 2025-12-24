import Image from "next/image";
import React from "react";
import menu from "../../images/icon-menu.svg";
import close from "../../images/icon-menu-close.svg";
import mobile from "../../images/mobile.jpg";
import desktop from "../../images/desktop.jpg";
import gaming from "../../images/gaming.jpg";
import retro from "../../images/retro.jpg";
import laptop from "../../images/laptop.jpg";
import logo from "../../images/logo.svg";

const Section = () => {
  return (
    <section className="px-6 font-inter md:py-10 md:px-20 bg-[#fffdfaff] text-[#fffdfaff] py-8">
      <header>
        <nav className="flex justify-between">
          <Image src={logo} className="w-12 md:w-14 md:h-9 h-8" alt="" />
          <div className="flex items-end">
            <Image src={menu} className="w-full md:hidden" alt="" />
            <div className="md:flex hidden gap-6">
              {["home", "new", "popular", "trending", "categories"].map(
                (btn) => (
                  <button className="capitalize text-[#5d5f79ff] cursor-pointer hover:text-[#f15e50ff] transition-all .5s ease-linear">
                    {btn}
                  </button>
                )
              )}
            </div>
          </div>
        </nav>
        <body>
          {/* hero */}
          <div className="grid grid-cols-1 md:grid-cols-3 mt-6 md:mt-10 max-w-screen gap-10">
            <div className="col-span-2 border-black">
              <Image
                src={mobile}
                alt=""
                className="gap-10 md:hidden w-full mb-5"
              />
              <Image
                src={desktop}
                alt=""
                className="gap-10 hidden md:block w-full mb-5"
              />

              <div className="md:flex justify-between">
                <h1 className="capitalize md:max-w-xs text-[#00001aff] leading-15 font-black text-5xl font-extrabol">
                  The Bright Future of web 3.0?
                </h1>
                <div className="flex flex-col gap-5 justify-between">
                  <p className="text-md text-[#5d5f79ff] md:max-w-md leading-8 font-light mt-2">
                    We dive into the next evolution of the web that claims to
                    put the power of platforms back into the hands of the
                    people. But is this really fufilling it's promise?
                  </p>
                  <button className="uppercase tracking-[.3rem] text-[#00001aff] font-bold w-fit px-8 p-4 bg-[#f15e50ff]">
                    read more
                  </button>
                </div>
              </div>
            </div>
            <div className="p-4 w-xs md:w-full col-span-1 bg-[#00001aff]">
              <h2 className="text-[#e9ab53ff] text-3xl font-semibold">New</h2>
              <div className="py-6 flex flex-col gap-3 border-b-[.5px]">
                <h3 className="font-semibold text-xl">
                  Hydrogen VS Electric Cars
                </h3>
                <p className="text-lg text-[#c5c6ceff]">
                  Will hydrogen-fueled cars ever catch up to EVs
                </p>
              </div>
              <div className="py-6 flex flex-col gap-3 border-b-[.5px]">
                <h3 className="font-semibold text-xl">
                  The Downsides of AI Artistry
                </h3>
                <p className="text-lg text-[#c5c6ceff]">
                  What are the possible adverse effects of on-demand AI image
                  generation
                </p>
              </div>
              <div className="py-6 flex flex-col gap-3">
                <h3 className="font-semibold text-xl">
                  Is VC Funding Drying Up?
                </h3>
                <p className="text-lg text-[#c5c6ceff]">
                  Private funding by VC firms is down 50% YOY. We take a look at
                  what means.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 md:flex col-span-1 gap-10">
            <div className="flex gap-6">
              <Image src={retro} alt="" className="w-25 h-35" />
              <div className="flex flex-col justify-between py-1">
                <h2 className="text-3xl font-semibold text-[#f15e50ff]">01</h2>
                <h3 className="text-lg text-[#00001aff] font-extrabold">
                  Reviving Retro PCs
                </h3>
                <p className="text-[#5d5f79ff] text-sm">
                  What happens when old PCs are given modern upgrades?
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <Image src={laptop} alt="" className="w-25 h-35" />
              <div className="flex flex-col justify-between py-1">
                <h2 className="text-3xl font-semibold text-[#f15e50ff]">02</h2>
                <h3 className="text-lg text-[#00001aff] font-extrabold">
                  Top 10 Laptops of 2022
                </h3>
                <p className="text-[#5d5f79ff] text-sm">
                  Our best picks for various needs and budgets.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <Image src={gaming} alt="" className="w-25 h-35" />
              <div className="flex flex-col justify-between py-1">
                <h2 className="text-3xl font-semibold text-[#f15e50ff]">03</h2>
                <h3 className="text-lg text-[#00001aff] font-extrabold">
                  The Growth of Growing
                </h3>
                <p className="text-[#5d5f79ff] text-sm">
                  How the pandemic has sparked fresh opportunities.
                </p>
              </div>
            </div>
          </div>
        </body>
      </header>
    </section>
  );
};

export default Section;
