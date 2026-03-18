import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Package {
    title: string;
    duration: bigint;
    description: string;
    price: number;
}
export interface Destination {
    name: string;
    description: string;
    price: number;
    location: string;
}
export type DestinationId = bigint;
export type PackageId = bigint;
export interface backendInterface {
    addDestination(name: string, description: string, location: string, price: number): Promise<DestinationId>;
    addPackage(title: string, duration: bigint, price: number, description: string): Promise<PackageId>;
    getDestination(id: DestinationId): Promise<Destination>;
    getPackage(id: PackageId): Promise<Package>;
    listDestinations(): Promise<Array<[DestinationId, Destination]>>;
    listPackages(): Promise<Array<[PackageId, Package]>>;
}
