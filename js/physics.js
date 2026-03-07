// ─── AABB Collision Resolution ────────────────────────────────────────────────
// Tests the entity against every platform and pushes it out of overlaps.
// Returns true if the entity is standing on solid ground this frame.

function overlapsOverheadPlatform(ex, ey, ew, eh) {
  const groundY = (currentLevel >= 3 && level3Phase === 'cave') ? CAVE_FLOOR_Y : GY;
  for (const p of platforms) {
    if (p.y >= groundY - 10) continue;  // skip ground
    if (ex + ew <= p.x || ex >= p.x + p.w || ey + eh < p.y || ey >= p.y + p.h) continue;
    if (p.t !== 2 && ey + eh <= p.y + 3) continue;  // standing on platform — not overhead (type 2 = ceiling, always block)
    return true;
  }
  return false;
}

function resolveAABB(ent) {
  let grounded = false;

  for (const p of platforms) {
    const ex = ent.x, ey = ent.y, ew = ent.w;
    const px = p.x,  py = p.y,  pw = p.w,  ph = p.h;
    // Ceiling (platform above ground): use squat height when squatting so Avi can duck under
    const groundY = (currentLevel >= 3 && level3Phase === 'cave') ? CAVE_FLOOR_Y : GY;
    const isCeiling = p.t === 2 || (py + ph < groundY - 5);
    const eh = (isCeiling && ent.squatting) ? 28 : ent.h;

    // Broad-phase: skip if there is no overlap at all
    if (ex + ew <= px || ex >= px + pw || ey + eh < py || ey >= py + ph) continue;

    // Calculate penetration depth along each axis
    const overlapLeft   = (ex + ew) - px;
    const overlapRight  = (px + pw) - ex;
    const overlapTop    = (ey + eh) - py;
    const overlapBottom = (py + ph) - ey;
    const min = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    // Resolve along the axis of least penetration
    if (min === overlapTop && ent.vy >= 0) {
      ent.y = py - eh;
      ent.vy = 0;
      grounded = true;
    } else if (min === overlapBottom && ent.vy < 0) {
      ent.y = py + ph;
      ent.vy = 0;
    } else if (min === overlapBottom && ent.vy >= 0) {
      // Head hitting ceiling while on ground — push out horizontally to stop walking under
      const entCenter = ex + ew / 2;
      const pCenter = px + pw / 2;
      if (entCenter < pCenter) {
        ent.x = px - ew;
      } else {
        ent.x = px + pw;
      }
      ent.vx = 0;
    } else if (min === overlapLeft) {
      ent.x = px - ew;
      ent.vx = 0;
    } else {
      ent.x = px + pw;
      ent.vx = 0;
    }
  }

  return grounded;
}
