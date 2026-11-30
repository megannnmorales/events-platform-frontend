import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import EventsList from "./EventsList";
import { vi } from "vitest";
import type { EventListItem } from "../../types";

vi.mock("../../hooks/useUser", () => ({
  default: () => ({ userState: { status: "anonymous" } }),
}));
vi.mock("../../hooks/useUserEventsList", () => ({
  default: () => ({ userEventsList: [], rsvpToEvent: vi.fn() }),
}));

const renderList = (events: EventListItem[]) => {
  return render(
    <MemoryRouter>
      <EventsList events={events} />
    </MemoryRouter>,
  );
};

const events: EventListItem[] = [
  {
    id: 1,
    title: "Summer Fest",
    description: "A fun summer event",
    starts_at: "2025-07-01T10:00:00Z",
    ends_at: "2025-07-01T18:00:00Z",
    organiser_id: 10,
  },
  {
    id: 2,
    title: "Winter Gala",
    description: "A fancy winter event",
    starts_at: "2025-12-01T19:00:00Z",
    ends_at: "2025-12-01T23:00:00Z",
    organiser_id: 11,
  },
];

test("renders an EventsCard for each event", () => {
  renderList(events);
  expect(
    screen.getByRole("heading", { name: "Summer Fest" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Winter Gala" }),
  ).toBeInTheDocument();
});

test("renders empty state when no events are passed", () => {
  renderList([]);
  expect(
    screen.getByText("There are no events at this time."),
  ).toBeInTheDocument();
});
