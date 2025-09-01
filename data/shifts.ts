export const staffGroups = [
  {
    department: "Bar Staff",
    employees: [
      { id: "1", name: "Carol Smith", role: "Senior Bartender" },
      { id: "2", name: "John Smith", role: "Bartender" }
    ],
    shifts: [
      { id: "s1", time: "10am-2pm", status: "Assigned" },
      { id: "s2", time: "3pm-6pm", status: "Approved Leave" }
    ]
  },
  {
    department: "Janitors",
    employees: [
      { id: "3", name: "Alex Doe", role: "Cleaner" },
      { id: "4", name: "Jane Roe", role: "Janitor" }
    ],
    shifts: [
      { id: "s3", time: "8am-12pm", status: "Assigned" }
    ]
  }
]