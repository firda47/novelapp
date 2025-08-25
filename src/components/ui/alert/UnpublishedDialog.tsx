"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Fragment, memo, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import TextAreaInput from "../../form/form-elements/TextAreaInput";
import TextArea from "../../form/input/TextArea";
import Checkbox from "../../form/input/Checkbox";
import { Button } from "@/components/ui/button";
import { MenuItemType, PendingProps } from "@/src/types";
import { Link2, Loader, Send } from "lucide-react";
import Link from "next/link";
import { DynamicLoadingIndicator } from "../loading/LoadingIndicator";
import { CloseIcon } from "@/src/icons";

const unpublishWarningDescription: string[] = [
  "Please note that this novel has already been approved and published.",
  "You are allowed to unpublish the novel only within 7 days from the initial publishing date.",
  "If you proceed with unpublishing, our team may contact you for further clarification.",
  "Failure to respond may result in strict action, especially for novels that have recorded coin transactions.",
  "If the novel requires corrections or updates after the 7-day period, it is strongly recommended to publish an updated version instead of unpublishing.",
  "Unpublishing is not intended for long-term or permanent removals of active published content.",
];

export const UnpublishNovelRequestSchema = z.object({
  reason: z
    .string()
    .min(10, { message: "Reason must be at least 10 characters" }),
  termsAgreed: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

type UnpublishAlertDialogProps = PendingProps & {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (
    params: {
      novel_id: number;
      action: "unpublish" | "republish";
    },
    values: z.infer<typeof UnpublishNovelRequestSchema>
  ) => void;
  params: {
    novel_id: number;
    action: "unpublish" | "republish";
  } | null;
};

export const UnpublishAlertDialog = memo(
  ({
    isOpen,
    onOpenChange,
    onSubmit,
    params,
    isPending,
  }: UnpublishAlertDialogProps) => {
    const form = useForm<z.infer<typeof UnpublishNovelRequestSchema>>({
      resolver: zodResolver(UnpublishNovelRequestSchema),
      defaultValues: {
        reason: "",
        termsAgreed: false,
      },
    });

    const handleSubmit = (
      values: z.infer<typeof UnpublishNovelRequestSchema>
    ) => {
      if (params) {
        onSubmit(params, values);
        // onOpenChange(false);
        form.reset();
      }
    };

    return (
      <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
        <AlertDialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-[600px]">
          <AlertDialogHeader>
            <Title params={params} />
            <div className="space-y-4">
              <Content params={params} />

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Reason for{" "}
                          {params && params.action === "unpublish"
                            ? "Unpublishing"
                            : "Republishing"}
                        </FormLabel>
                        <FormControl>
                          <TextArea
                            placeholder={`Enter your reason for ${params && params.action === "unpublish" ? "unpublishing" : "republishing"} the novel `}
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="termsAgreed"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center space-x-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <div className="grid gap-1.5 leading-none">
                            <FormLabel className="text-sm font-medium leading-none">
                              I understand and agree to the terms above
                            </FormLabel>
                            <p className="text-sm text-muted-foreground">
                              You must agree to all conditions before{" "}
                              {params && params.action === "unpublish"
                                ? "unpublishing"
                                : "republishing"}
                              .
                            </p>
                          </div>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <AlertDialogFooter>
                    <AlertDialogCancel
                      onClick={() => {
                        form.reset();
                        onOpenChange(false);
                      }}
                    >
                      Cancel
                    </AlertDialogCancel>
                    <Button type="submit">
                      {isPending ? (
                        <Loader className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="mr-2 h-4 w-4" />
                      )}
                      Confirm{" "}
                      {params && params.action === "unpublish"
                        ? "Unpublish"
                        : "Republish"}
                    </Button>
                  </AlertDialogFooter>
                </form>
              </Form>
            </div>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
);

const Title = memo(({ params }: any) => (
  <AlertDialogTitle>
    {params && params.action === "unpublish"
      ? "Unpublish Novel Confirmation"
      : "Republish Novel Confirmation"}
  </AlertDialogTitle>
));

const Content = memo(({ params }: any) => (
  <Fragment>
    {params && params.action === "unpublish" ? (
      <div className="space-y-3 flex flex-col">
        {unpublishWarningDescription.map((warning, index) => (
          <AlertDialogDescription
            className="sm:text-xs md:text-sm lg:text-sm text-gray-500 dark:text-gray-400 font-normal"
            key={index}
          >
            {index + 1}. {warning}
          </AlertDialogDescription>
        ))}
      </div>
    ) : (
      <AlertDialogDescription className="sm:text-xs md:text-sm lg:text-sm text-gray-500 dark:text-gray-400 font-normal">
        Thank you for choosing to republish your novel! Many readers are eagerly
        waiting to dive back into your story. Let's get it republished!
      </AlertDialogDescription>
    )}
  </Fragment>
));

type DialogType = "delete" | "continuing_chapter";

interface DynamicAlertDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  params: {
    novel_id: number;
    type: MenuItemType;
  } | null; // e.g. { novel_id: number }
  onSubmit?: (novel_id: { novel_id: number; type: MenuItemType }) => void;
}
export const DynamicAlertDialog = ({
  isOpen,
  onOpenChange,
  params,
  onSubmit,
}: DynamicAlertDialogProps) => {
  if (!params) return null;
  const handleDelete = () => {
    if (onSubmit && params) {
      onSubmit(params);
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        {params.type === "delete" ? (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
              <AlertDialogDescription className="sm:text-xs md:text-sm lg:text-sm text-gray-500 dark:text-gray-400 font-normal">
                This action cannot be undone. It will permanently delete the
                novel and remove it from your database.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </>
        ) : params.type === "continuing_chapter" ? (
          <>
            <AlertDialogHeader>
              <div className="flex flex-row items-center justify-between">
                <AlertDialogTitle>Edit Chapter Request</AlertDialogTitle>
                <AlertDialogCancel className="cursor-pointer">
                  <CloseIcon />
                </AlertDialogCancel>
              </div>

              <AlertDialogDescription className="sm:text-xs md:text-sm lg:text-sm text-gray-500 dark:text-gray-400 font-normal">
                You must submit a request to edit chapters that have already
                been published. If you only wish to view the chapters, please
                continue to the workspace. However, if you want to update
                chapters, ensure they are marked as UNPUBLISHED NOVELS.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <Button asChild variant={"outline"}>
                <Link
                  href={`/work-space/novel/${params.novel_id}/chapter/first/edit`}
                >
                  <DynamicLoadingIndicator>
                    <Link2 className="mr-2 h-4 w-4" />
                  </DynamicLoadingIndicator>

                  <span className="cursor-pointer">Just Reading</span>
                </Link>
              </Button>

              <AlertDialogAction onClick={handleDelete}>
                Make novel unpublished and edit it
              </AlertDialogAction>
            </AlertDialogFooter>
          </>
        ) : null}
      </AlertDialogContent>
    </AlertDialog>
  );
};
