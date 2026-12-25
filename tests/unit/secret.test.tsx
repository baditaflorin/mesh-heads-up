import { describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { createMockRoom } from "@baditaflorin/mesh-common/testing";
import { Feature } from "../../src/Feature";
import { config } from "../../src/config";

const WORDS = /volcano|bicycle|rainbow|pancake|astronaut|library|octopus|campfire/i;

describe("the secret word", () => {
  it("does not show on the phone of the player who guesses", () => {
    const room = createMockRoom();
    render(<Feature room={room} config={config} />);
    act(() => screen.getByRole("button", { name: "Start clue relay" }).click());
    for (let turn = 0; turn < 8; turn++) {
      expect(screen.getByText("Your turn to guess")).toBeInTheDocument();
      expect(document.body.textContent).not.toMatch(WORDS);
      act(() => screen.getByRole("button", { name: /Got it/ }).click());
    }
    expect(screen.getByText("Guessed together: 8")).toBeInTheDocument();
  });
});
