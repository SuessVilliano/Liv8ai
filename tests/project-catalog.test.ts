import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, archivedProjects, categories } from "../client/src/lib/project-catalog";
test("project catalog contains unique ids and destinations, with no archived links",()=>{
  assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
  assert.equal(new Set(projects.map(p=>p.href)).size,projects.length);
  assert.ok(projects.every(p=>p.href.startsWith("https://")||p.href.startsWith("/")));
  assert.ok(projects.every(p=>categories.includes(p.category)));
  assert.ok(projects.every(p=>!archivedProjects.includes(p.title)));
  assert.equal(projects.find(p=>p.id==="trade-hybrid-pro")?.href,"https://pro.tradehybrid.co");
});
test("homepage has four featured projects and useful workflow descriptions",()=>{
  assert.equal(projects.filter(p=>p.featured).length,4);
  assert.ok(projects.every(p=>p.workflow.length===3&&p.description.length>20));
});
