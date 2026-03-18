import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type Destination = {
    name : Text;
    description : Text;
    location : Text;
    price : Float;
  };

  type Package = {
    title : Text;
    duration : Nat; // In days
    price : Float;
    description : Text;
  };

  type DestinationId = Nat;
  type PackageId = Nat;

  let destinations = Map.empty<DestinationId, Destination>();
  let packages = Map.empty<PackageId, Package>();

  var nextDestinationId = 0;
  var nextPackageId = 0;

  public shared ({ caller }) func addDestination(name : Text, description : Text, location : Text, price : Float) : async DestinationId {
    let id = nextDestinationId;
    destinations.add(id, {
      name;
      description;
      location;
      price;
    });
    nextDestinationId += 1;
    id;
  };

  public shared ({ caller }) func addPackage(title : Text, duration : Nat, price : Float, description : Text) : async PackageId {
    let id = nextPackageId;
    packages.add(id, {
      title;
      duration;
      price;
      description;
    });
    nextPackageId += 1;
    id;
  };

  public query ({ caller }) func getDestination(id : DestinationId) : async Destination {
    switch (destinations.get(id)) {
      case (null) { Runtime.trap("Destination not found") };
      case (?destination) { destination };
    };
  };

  public query ({ caller }) func getPackage(id : PackageId) : async Package {
    switch (packages.get(id)) {
      case (null) { Runtime.trap("Package not found") };
      case (?package) { package };
    };
  };

  public query ({ caller }) func listDestinations() : async [(DestinationId, Destination)] {
    destinations.toArray();
  };

  public query ({ caller }) func listPackages() : async [(PackageId, Package)] {
    packages.toArray();
  };
};
