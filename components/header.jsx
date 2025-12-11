"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import { Authenticated, Unauthenticated } from "convex/react";
import { BarLoader } from "react-spinners";
import { useStoreUserEffect } from "@/hooks/use-stote-user";
import { Building, Ghost, Plus, Ticket } from "lucide-react";

const Header = () => {
  const { isLoading } = useStoreUserEffect();
  const [showUpgradeModel, setShowUpgradeModel] = useState(false);
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-bottom">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* logo */}
          <Link href={"/"} className=" flex items-center">
            <Image
              src="/spott.png"
              alt="Spotto Logo"
              width={500}
              height={500}
              className="w-full h-11"
              priority
            />
          </Link>

          {/* Search and location in desktop-only */}

          {/* Right Actions */}
          <div className="flex items-center">
            <Button
              variant={"ghost"}
              size={"sm"}
              onClick={() => setShowUpgradeModel(true)}
            >
              Pricing
            </Button>
            <Button variant={"ghost"} size={"sm"} asChild className={"mr-2"}>
              <Link href={"/explore"}>Explore</Link>
            </Button>
            <Authenticated>
              {/* //before we are using SignedIn and SignedOut but now we are using
              Authenticated and Unauthenticated from convex/react becausw we
              connecte to convex database and protecting routes by using useAuth */}
              {/* create-event */}
              <Button size={"sm"} asChild className={"flex gap-2 mr-4"}>
                <Link href={"/create-event"}>
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Create Event</span>
                </Link>
              </Button>
              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="MY Tickets"
                    labelIcon={<Ticket size={16} />}
                    href="/my-tickets"
                  />
                  <UserButton.Link
                    label="MY Events"
                    labelIcon={<Building size={16} />}
                    href="/my-events"
                  />
                </UserButton.MenuItems>
              </UserButton>
            </Authenticated>

            <Unauthenticated>
              <SignInButton mode="modal">
                <Button size="sm">Sign In</Button>
              </SignInButton>
            </Unauthenticated>
          </div>
        </div>
        {/* Mobile search and loaction Menu */}
        {/* loder */}
        {isLoading && (
          <div className="absolute bottom-0 left-0 w-full">
            <BarLoader width={"100%"} color="#a855f7" />
          </div>
        )}
      </nav>
      {/* modals */}
    </>
  );
};

export default Header;
