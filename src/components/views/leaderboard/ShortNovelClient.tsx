import { Params } from "@/app/(app)/(dashboard)/dashboard/(others-pages)/(novels)/novels/repository/page";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { IPagination } from "@/src/types/api";
import { Session } from "next-auth";
import React, { Fragment } from "react";
import ListRepositoryClient from "../../repository/ListRepositoryClient";

type Props = {
  pageType: string;
  data: NovelDetailResponse[];
  session: Session;
  paginations: IPagination;
  searchParams?: Params;
};

/**
 * Renders a client component for displaying a list of short novels.
 *
 * @param resp - The response object containing payload data and pagination information.
 * @param sessions - The session object containing user session details.
 * @param resolvedParams - Optional search parameters for filtering the list of novels.
 *
 * This component utilizes the `ListRepositoryClient` to display a paginated list of short novels.
 */

const ShortNovelClient = ({ data, session, searchParams }: Props) => {
  return <Fragment></Fragment>;
};
