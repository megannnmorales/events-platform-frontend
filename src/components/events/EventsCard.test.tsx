import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import EventsCard, { type EventsCardProps } from "./EventsCard";

const renderCard = (props: EventsCardProps) => {
  return render(
    <MemoryRouter>
      <EventsCard {...props} />
    </MemoryRouter>,
  );
};

const baseProps: EventsCardProps = {
  id: 1,
  title: "Summer Fest",
  description: "A fun summer event",
  starts_at: "2025-07-01T10:00:00Z",
  ends_at: "2025-07-01T18:00:00Z",
  isAttending: false,
  isLoggedIn: true,
};

test("renders event title, description, and dates", () => {
  renderCard(baseProps);
  expect(
    screen.getByRole("heading", { name: "Summer Fest" }),
  ).toBeInTheDocument();
  expect(screen.getByText("A fun summer event")).toBeInTheDocument();
  expect(screen.getByText(/1 Jul 2025/)).toBeInTheDocument();
});

test("shows 'Log in to RSVP' when user is not logged in", () => {
  renderCard({ ...baseProps, isLoggedIn: false });
  expect(
    screen.getByRole("button", { name: "Log in to RSVP" }),
  ).toBeInTheDocument();
});

test("shows 'I want to attend' when logged in and not attending", () => {
  renderCard({ ...baseProps, isLoggedIn: true, isAttending: false });
  expect(
    screen.getByRole("button", { name: "I want to attend" }),
  ).toBeInTheDocument();
});
