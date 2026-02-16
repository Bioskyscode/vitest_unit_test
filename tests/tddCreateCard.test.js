import { describe, it, expect } from "vitest";
import { createCard } from "../src/tddCreateCard";

describe('createCard', () => {
    const suits = ["Hearts", "Diamonds", "Clubs", "Spades"]
    const values = ["Ace", "2", "3", "4", "5", "7", "8", "9", "10", "11", "12", "13", "King"]
    const cards = createCard({ suits, values })

    it('returns an array', () => {
        expect(Array.isArray(cards)).toBe(true)
    });

    it('creates a deck of 52 cards', () => {
        expect(cards).toHaveLength(52)
    });

    it('throws an error if suits or values are not stndard lengths', () => {
        expect(() => createCard({ suits: ["Clubs"], values })).toThrow(/4/)
        expect(() => createCard({ suits, values: ["4", "7"] })).toThrow(/13/)
    });

    it('throws an error if suits or values are not arrays', () => {
        expect(() => createCard({ suits: "not an array", values })).toThrow()
        expect(() => createCard({ suits, values: "not an array" })).toThrow()
    });

    it('creates card objects with {value, suit}', () => {
        const sample = cards[0]
        expect(sample).toBeTypeOf("object")
        expect(sample).toHaveProperty("suit")
        expect(sample).toHaveProperty("value")
    });

    it('creates combinations of suits and values', () => {
        const tenOfClubs = cards.find(c => c.value === "10" && c.suit === "Clubs")
        expect(tenOfClubs).toBeDefined()

        const aceOfDaimonds = cards.find(c => c.value === "Ace" && c.suit === "Diamonds")
        expect(aceOfDaimonds).toBeDefined()
    });

    it('throws an error for duplicate suits or values', () => {
        expect(() => createCard({
            suits: ["Hearts", "Diamonds", "Diamonds", "Spades"],
            values
        })).toThrow(/duplicates/)

        expect(() => createCard({
            suits,
            values: ["Ace", "3", "3", "4", "5", "7", "8", "9", "10", "11", "12", "13", "King"]
        })).toThrow(/duplicates/)

    });

});
