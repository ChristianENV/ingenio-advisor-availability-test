"use client"

import { useQuery } from "@tanstack/react-query"

import { advisorDirectoryQueryOptions } from "./advisor-directory-query-options"

export function useAdvisorDirectoryQuery() {
  return useQuery(advisorDirectoryQueryOptions())
}
