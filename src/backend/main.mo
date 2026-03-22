import Array "mo:core/Array";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Message = {
    name : Text;
    email : Text;
    message : Text;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      switch (Text.compare(message1.name, message2.name)) {
        case (#equal) { Text.compare(message1.email, message2.email) };
        case (order) { order };
      };
    };
  };

  let messages = Map.empty<Text, Message>();

  public shared ({ caller }) func submitMessage(name : Text, email : Text, message : Text) : async () {
    let msg : Message = { name; email; message };
    messages.add(name, msg);
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    messages.values().toArray().sort();
  };

  public query ({ caller }) func getMessage(name : Text) : async Message {
    switch (messages.get(name)) {
      case (null) { Runtime.trap("Message not found") };
      case (?message) { message };
    };
  };
};
