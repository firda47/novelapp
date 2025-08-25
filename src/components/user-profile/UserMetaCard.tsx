"use client";
import React, { useCallback, useState, useTransition } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";

import Image from "next/image";

import { signOut, useSession } from "next-auth/react";
import Constant from "@/src/constants";
import { deleteAccount } from "@/src/lib/services/server/auth-service";
import Link from "next/link";
import { toast } from "sonner";
import { Session } from "next-auth";

interface UserMetaCardProps {
  userProfile: {
    id: string;
    displayName?: string;
    fullName?: string;
    bio?: string;
    photoUrl?: string;
    address?: {
      cityState?: string;
    };
    socialLinks?: {
      facebook?: string;
      x?: string;
      linkedin?: string;
      instagram?: string;
    };
  };
}

export default function UserMetaCard({ data }: { data: Session }) {
  const [isPending, startTransition] = useTransition();
  const {
    isOpen: isDeleteModalOpen,
    openModal: openDeleteModal,
    closeModal: closeDeleteModal,
  } = useModal();

  const handleDeleteAccount = useCallback(() => {
    startTransition(async () => {
      closeDeleteModal();
      // const resp = await deleteAccount(data?.accessToken!);

      // if (resp.status_code != 200) {
      //   toast.error(resp.message);
      // } else {
      //   signOut().then(() => {
      //     toast.success("Your account has been deleted.");
      //   });
      // }
    });
  }, []);
  return (
    <>
      {/* Profile Card */}
      <div className="rounded-2xl border border-gray-200 p-5 dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex w-full flex-col items-center gap-6 xl:flex-row">
            <div className="h-20 w-20 overflow-hidden rounded-full border border-gray-200 dark:border-gray-800">
              <Image
                width={80}
                height={80}
                src={data?.user.photo_url || Constant.smallLogo}
                alt={data?.user.display_name || "User"}
              />
            </div>

            <div className="order-3 xl:order-2">
              <h4 className="mb-2 text-center text-lg font-semibold text-gray-800 dark:text-white/90 xl:text-left">
                {data?.user.display_name}
              </h4>
              <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Hai, am Creator
                </p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {/* {userProfile.address?.cityState || "No location"} */}
                  Coin {data?.user.coins || 0}
                </p>
              </div>
            </div>

            <div className="order-2 flex grow items-center gap-2 xl:order-3 xl:justify-end">
              {/* <SocialIcon href={userProfile.socialLinks?.facebook}>
                <svg
                  className="fill-current"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.6666 11.2503H13.7499L14.5833 7.91699H11.6666V6.25033C11.6666 5.39251 11.6666 4.58366 13.3333 4.58366H14.5833V1.78374C14.3118 1.7477 13.2858 1.66699 12.2023 1.66699C9.94025 1.66699 8.33325 3.04771 8.33325 5.58342V7.91699H5.83325V11.2503H8.33325V18.3337H11.6666V11.2503Z"
                    fill=""
                  />
                </svg>
              </SocialIcon> */}
              {/* Add other social icons similarly */}
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={openDeleteModal}
              disabled={isPending}
              isLoading={isPending}
              className="gap-2 rounded-full"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        className="max-w-md"
      >
        <div className="rounded-2xl bg-white p-6 dark:bg-gray-900">
          <h4 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white/90">
            Confirm Account Deletion
          </h4>
          <p className="mb-6 text-gray-600 dark:text-gray-400">
            Are you sure you want to delete your account? This action cannot be
            undone and all your data will be permanently removed. Please note
            that if you have received any earnings from Nove, you must adhere to
            the terms outlined in our account deletion policy, which can be
            found at the link below.{" "}
            <Link
              href="/terms"
              className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
            >
              Terms of Condition
            </Link>
          </p>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={closeDeleteModal}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleDeleteAccount}
              disabled={isPending}
              isLoading={isPending}
            >
              {isPending ? "Deleting..." : "Delete Account"}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
const SocialIcon = ({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) => (
  <a
    href={href || "#"}
    target="_blank"
    rel="noreferrer"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/5"
  >
    {children}
  </a>
);
