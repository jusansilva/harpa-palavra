import { describe,expect,it } from "vitest";
import { studyLessons,validateStudyPlan } from "../src/lib/study-plan";
describe("365-day Bible study plan",()=>{
 it("covers every Protestant Bible chapter once in eight stages",()=>{expect(validateStudyPlan()).toEqual({days:365,stages:8,chapters:1189,uniqueChapters:1189,books:66,valid:true});});
 it("keeps Lucas 1 through 7 as the first week",()=>{expect(studyLessons.slice(0,7).map(item=>item.readings[0])).toEqual(Array.from({length:7},(_,index)=>({bookId:42,book:"Lucas",chapter:index+1})));});
});
