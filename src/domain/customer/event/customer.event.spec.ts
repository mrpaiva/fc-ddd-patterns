import EventDispatcher from "../../@shared/event/event-dispatcher";
import Address from "../value-object/address";
import CustomerCreatedEvent from "./customer-created.event";
import EnviaConsoleLog1Handler from "./handler/envia-console-log-1-when-customer-is-created.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log-2-when-customer-is-created.handler";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import EnviaConsoleLogHandler from "./handler/envia-console-log-when-customer-address-is-changed.handler";

describe("Customer domain events tests", () => {
  it("should notify EnviaConsoleLog1Handler when a customer is created", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLog1Handler();
    const spyHandler = jest.spyOn(handler, "handle");
    const spyConsole = jest.spyOn(console, "log").mockImplementation(() => {});

    eventDispatcher.register("CustomerCreatedEvent", handler);

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]
    ).toMatchObject(handler);

    eventDispatcher.notify(new CustomerCreatedEvent({}));

    expect(spyHandler).toHaveBeenCalled();
    expect(spyConsole).toHaveBeenCalledWith(
      "Esse é o primeiro console.log do evento: CustomerCreated"
    );

    spyConsole.mockRestore();
  });

  it("should notify both handlers when a customer is created", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const spyHandler1 = jest.spyOn(handler1, "handle");
    const spyHandler2 = jest.spyOn(handler2, "handle");
    const spyConsole = jest.spyOn(console, "log").mockImplementation(() => {});

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length
    ).toBe(2);

    eventDispatcher.notify(new CustomerCreatedEvent({}));

    expect(spyHandler1).toHaveBeenCalled();
    expect(spyHandler2).toHaveBeenCalled();
    expect(spyConsole).toHaveBeenCalledWith(
      "Esse é o primeiro console.log do evento: CustomerCreated"
    );
    expect(spyConsole).toHaveBeenCalledWith(
      "Esse é o segundo console.log do evento: CustomerCreated"
    );

    spyConsole.mockRestore();
  });

  it("should notify EnviaConsoleLogHandler when a customer address is changed", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const spyHandler = jest.spyOn(handler, "handle");
    const spyConsole = jest.spyOn(console, "log").mockImplementation(() => {});

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0]
    ).toMatchObject(handler);

    const address = new Address("Street 1", 1, "Zipcode 1", "City 1");
    eventDispatcher.notify(
      new CustomerAddressChangedEvent({
        id: "123",
        name: "Customer 1",
        address,
      })
    );

    expect(spyHandler).toHaveBeenCalled();
    expect(spyConsole).toHaveBeenCalledWith(
      "Endereço do cliente: 123, Customer 1 alterado para: Street 1, 1, Zipcode 1, City 1"
    );

    spyConsole.mockRestore();
  });
});
