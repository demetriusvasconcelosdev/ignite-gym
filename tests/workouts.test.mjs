import test from "node:test";
import assert from "node:assert/strict";
import { exerciseName } from "../src/domain/workouts.ts";
test("workouts rules", () =>
  assert.equal(exerciseName("ignitegym://workout/Press"), "Press"));
