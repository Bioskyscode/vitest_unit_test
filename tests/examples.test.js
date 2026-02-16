import { describe, expect, it } from "vitest";
import { longestString, isPrime, shippingCost } from "../src/examples";

describe('longestStr', () => {

    it ('returns the longest string', () => {
        const longest = longestString("Naija", "Nigeria")
        expect(longest).toBe("Nigeria")
    })

    it ('returns the first string when both are of equal length', () => {
        const equal = longestString("Naira", "Naija")
        expect(equal).toBe("Naira")
    })

    it ('handles empty strings', () => {
        expect(longestString("", "Nigeria")).toBe("Nigeria")
        expect(longestString("Naira", "")).toBe("Naira")
        expect(longestString("", "")).toBe("")
    })

     it ('handles empty strings', () => {
        expect(longestString("    Abj     ", "Owan East")).toBe("Owan East")
    })

})

/////////////////////////////////////////////////////////////////////////

describe('isPrime', () => {
     it("treats 0 and 1 as non-prime, and 2 as prime", () => {
        expect(isPrime(0)).toBe(false)
        expect(isPrime(1)).toBe(false)
        expect(isPrime(2)).toBe(true)
     })

     it("returns false for all even numbers > 2", () => {
        expect(isPrime(4)).toBe(false)
        expect(isPrime(10)).toBe(false)
        expect(isPrime(200)).toBe(false)
     })

     it("identifies common primes", () => {
        const num = [3, 5, 17]
        const result = num.map(isPrime)
        expect(result).toEqual([true, true, true])
     })

     it("returns false for perfect square relably", () => {
        const num = [25,49,64]
        const result = num.map(isPrime)
        expect(result).toEqual([false, false, false])
     })

     it("returns false for non-integers", () => {
       expect(isPrime(5.2)).toBe(false)
     })

     it("throws an error for non-number imputs", () => {
        const badCall = () => isPrime("err")
        expect(badCall).toThrow("Imput gatto be a number")
     })

})

////////////////////////////////////////////////////////

describe('shippingCost', () => {
     it.each([
        {weight:0.2, expected:3.99},
        {weight:3.2, expected:5.99},
        {weight:10.2, expected:8.99},
        {weight:50.2, expected:14.99},
     ]) ("charges $ $expected for $weight kg", ({weight,expected})=>{
        expect(shippingCost(weight)).toBe(expected)
     }) 

     it ("charges correct prices at boundries", ()=>{
        expect(shippingCost(1)).toBe(3.99) //upper of first tier
        expect(shippingCost(5)).toBe(5.99)  //upper of second tier
        expect(shippingCost(20)).toBe(8.99)  //upper of third tier
        expect(shippingCost(20.01)).toBe(14.99)  //above third tier
     }) 

     it ("applies FREESHIPPING coupon exactly", ()=>{
        expect(shippingCost(1, "FREESHIPPING")).toBe(0)
        expect(shippingCost(3.2, "FREESHIPPING")).toBe(0)
        expect(shippingCost(10.2,"FREESHIPPING")).toBe(0)
     }) 

     it ("ignores non-matching coupon", ()=>{
        expect(shippingCost(1, "freeshipping")).toBe(3.99)
        expect(shippingCost(1, "FREESHIPPING  ")).toBe(3.99)
        expect(shippingCost(1, " FREESHIPPING")).toBe(3.99)
        expect(shippingCost(1, "NOTHING")).toBe(3.99)
        expect(shippingCost(10.2,"")).toBe(8.99)
     }) 

      it ("throws an error for invalid weights", ()=>{
        expect(()=>shippingCost(0)).toThrow(/(?=.*weight)(?=.*0)/i)
        expect(()=>shippingCost(-5)).toThrow(/(?=.*weight)(?=.*0)/i)
        expect(()=>shippingCost("tee")).toThrow(/(?=.*weight)(?=.*number)/i)
     }) 

     it ("throws coupon is not a string", ()=>{
        expect(()=>shippingCost(0, 2)).toThrow(/(?=.*coupon)/i)
        expect(()=>shippingCost(-5, null)).toThrow(/(?=.*coupon)/i)
     }) 
    
})