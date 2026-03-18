import { useQuery } from "@tanstack/react-query";
import type { Destination, Package } from "../backend";
import { useActor } from "./useActor";

export function useListDestinations() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[bigint, Destination]>>({
    queryKey: ["destinations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDestinations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListPackages() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[bigint, Package]>>({
    queryKey: ["packages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPackages();
    },
    enabled: !!actor && !isFetching,
  });
}
