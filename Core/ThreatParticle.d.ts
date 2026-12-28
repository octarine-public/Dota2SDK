// AUTO-GENERATED - do not edit.
/** Which control points of a particle carry the cast it shows: the caster, where the effect starts and ends, the unit it is bound to. */
interface IParticleRoles<T extends Ability = Ability> {
	/** Control point whose entity is the caster; its fallback position starts the effect when `Start` is absent. */
	readonly Source?: number
	/** Control point whose position starts the effect, for one that does not start at the caster. */
	readonly Start?: number
	/** Control point whose position ends the effect: the far end of a line, the centre of a landing. */
	readonly Target?: number
	/** Control point whose entity the effect is bound to; a flying effect that gets a unit there has caught it. */
	readonly TargetEntity?: number
	/**
	 * The ability's special value the effect lands that many seconds after the particle shows, for
	 * a particle shown at a set moment of the cast and not as it goes off - Meteor Hammer's fall,
	 * `land_time` after the channel; without it the landing waits what is left of the ability's
	 * `ActivationDelay` since it went off.
	 */
	readonly LandsAfter?: string
	/** Seconds past `LandsAfter` it lands, the step of its own think: M.A.D.'s barrel. */
	readonly LandsLag?: number
	/**
	 * Control point whose x is the seconds till the effect lands on the unit in `TargetEntity`,
	 * for a cast through with its unit by then, a spell block of its asked as it went off: Glimpse's
	 * way back. No block up later takes it (`Threat.PastBlock`).
	 */
	readonly LandsIn?: number
	/**
	 * Whether the particle shows as the cast point begins, not as the effect goes off - Reverse
	 * Polarity's, Finger of Death's, sent even while its caster is unseen: the effect goes off the
	 * ability's `CastPoint` after it, at the spot of the unit in `Source`; a cast at a unit, along a
	 * line or a cone, or a circle at a point (Terrorize) goes at any unit in reach of that spot, a
	 * guess (`Threat.Guessed`). A cast whose caster is seen in its phase is its cast's own sign.
	 */
	readonly CastStart?: boolean
	/**
	 * For a particle shown as the cast point begins: whether it lives through the cast point, as
	 * Reverse Polarity's does, so the game ending it before the cast goes off means the cast was
	 * cancelled. One the game lets go at once, as Finger of Death's, tells nothing of a cancel, and
	 * its threat stands till the cast would land.
	 */
	readonly CastLives?: boolean
	/**
	 * Whether the particle shows as the effect lands - a field's, Shrapnel's after its delay: it
	 * covers its spot from then, no flight and no delay before it.
	 */
	readonly Lands?: boolean
	/**
	 * For one that `Lands`: whether its field stands its time (`Ability.LingersFor`) by itself, the
	 * game letting the particle go as it makes it - Macropyre's fire. Any other field goes with its
	 * particle.
	 */
	readonly Stands?: boolean
	/**
	 * Control point whose x is the radius the particle shows: one showing another radius than the
	 * ability's `AOERadius` belongs to another ability sharing the particle - the Morphling boss
	 * marks his Culling Blade and his Adaptive Strike with the same marker.
	 */
	readonly Radius?: number
	/** How many times the ability's `Speed` the effect flies at, for one not as fast as its cast: Swashbuckle's strikes beside the dash. 1 when left out. */
	readonly SpeedFactor?: number
	/** Whether the particle reports the launch of a projectile the server does not announce separately. */
	readonly Flight?: boolean
	/** Whether the flight's particle keeps reporting its position as it changes direction. */
	readonly TrackFlight?: boolean
	/**
	 * Control point that goes with the unit the cast spawned (`ThreatUnit`), for one the game gives
	 * no owner: the particle tells whose it is when its caster is in the fog of war - Illusory Orb,
	 * which set out at the point in `Source`.
	 */
	readonly Spawned?: number
	/**
	 * Whether the particle shows a field round its caster, on him, while it lasts - going where he
	 * goes: Scorched Earth's on Doom (`AuraSign`).
	 */
	readonly Aura?: boolean
	/**
	 * Whether the particle is a tether holding the unit at `TargetEntity` to its caster while it
	 * lasts (`TetherSign`): the Dark Carnival's Spirit Siphon, whose link no modifier on the unit shows.
	 */
	readonly Tether?: boolean
	/**
	 * The part of the ability's effects the particle shows, for one that hurts on terms of its own
	 * (`AbilityPart`): the cloud Cogliacci leaves beside his ride.
	 */
	readonly Part?: new (ability: Ability) => AbilityPart<T>
	/**
	 * The part of the ability's effects a flight lays on those it passes over, ahead of what it
	 * lands at its end: a threat of its own beside that one, its course the part's to tell
	 * (`AbilityPart.GetParticleShapeTimeline`) - the frostbite of Ice Blast's ball.
	 */
	readonly Passing?: new (ability: Ability) => AbilityPart<T>
}
