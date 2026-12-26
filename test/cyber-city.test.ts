import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { CITY_AT, cityLines, cyberCity } from "../src/walk/cyber-city.js";

describe("the city on Cyberspace's horizon", () => {
  it("is the same city every time, and small: under 300 lines", () => {
    const one = cityLines();
    expect(cityLines()).toEqual(one);
    expect(one.at.length).toBe(one.colour.length);
    expect(one.at.length / 6).toBeLessThan(300);
  });

  it("stands on the floor, far behind the arrival, and nothing of it comes nearer", () => {
    const { at } = cityLines();
    for (let i = 0; i < at.length; i += 3) {
      expect(at[i + 1]).toBeGreaterThanOrEqual(0);
      expect(at[i + 2]! + CITY_AT).toBeGreaterThanOrEqual(CITY_AT);
    }
  });

  it("is one draw that no pointer finds, past the fog in its own colours", () => {
    const city = cyberCity();
    city.updateMatrixWorld(true);
    expect((city.material as THREE.LineBasicMaterial).fog).toBe(false);
    const ray = new THREE.Raycaster(new THREE.Vector3(0, 5, 0), new THREE.Vector3(0, 0, 1));
    ray.params.Line.threshold = 50;
    expect(ray.intersectObject(city)).toEqual([]);
  });

  it("isn't drawn for someone facing the way they arrive", () => {
    const city = cyberCity();
    city.updateMatrixWorld(true);
    const eyes = new THREE.PerspectiveCamera(90, 1.8, 0.05, 700);
    eyes.position.set(0, 1.6, 4);
    const sees = (): boolean => {
      eyes.updateMatrixWorld(true);
      return new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(eyes.projectionMatrix, eyes.matrixWorldInverse)).intersectsObject(city);
    };
    expect(sees()).toBe(false);
    eyes.rotation.y = Math.PI;
    expect(sees()).toBe(true);
  });
});
