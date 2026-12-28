export type ServiceId = "fpga" | "asic" | "web" | "office";

export type Service = {
  id: ServiceId;
  name: string;
  /** Details that help us answer a first email properly. */
  include: string[];
};

export const officeSupplies: Service = {
  id: "office",
  name: "Office supplies",
  include: [
    "Your agency or organization",
    "The brand and product code of each item",
    "The quantity of each item",
    "The delivery city",
    "The date you need them",
  ],
};

export const services: Service[] = [
  officeSupplies,
  {
    id: "fpga",
    name: "FPGA porting",
    include: [
      "The device you use now",
      "The device you are moving to, if you have chosen one",
      "The design language, such as Verilog or VHDL",
      "Your deadline",
    ],
  },
  {
    id: "asic",
    name: "ASIC verification",
    include: [
      "What the chip or block does",
      "How complete the design and specification are",
      "Any testbench you already have",
      "Your tape-out date",
    ],
  },
  {
    id: "web",
    name: "Web design",
    include: [
      "Your current website address, if you have one",
      "What visitors should be able to do",
      "Websites you like",
      "Your launch date",
    ],
  },
];
