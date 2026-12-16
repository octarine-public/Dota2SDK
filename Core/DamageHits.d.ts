// AUTO-GENERATED - do not edit.
/**
 * Hits on one unit as parallel arrays, one index a hit: when each lands (`Times`), its damage
 * before and after what the unit takes off (`Raws`, `Dealt`, `Whole`), and the ability and damage
 * type it was noted under (`From`). `Unit.DamageOverTimeHits` fills one with the ticks of damage
 * over time on a unit, none of a `DamageTicks.Removal` among them; `Modifier.DamageUntil` and
 * `DamageTicks.Hits` note into one. In the order noted until `Sort` puts them in landing order.
 * @example
 * const ticks = creep.DamageOverTimeHits(landsAt, ATTACK_DAMAGE_STRENGTH.DAMAGE_MIN, hits)
 * for (let i = 0; i < ticks.Count; i++) {
 * 	console.log(ticks.Abilities[i]?.Name, ticks.Times[i] - GameState.RawGameTime, ticks.Dealt[i])
 * }
 */
declare class DamageHits {
	/** Game time each hit lands. */
	public readonly Times: number[]
	/** Raw damage of each hit, before amplification and the unit's reductions. */
	public readonly Raws: number[]
	/**
	 * Damage each hit deals the unit after its reductions, through its shields as the hits
	 * before left them.
	 */
	public readonly Dealt: number[]
	/**
	 * Damage each hit deals the unit as though the hit broke it first, through its blocks as they
	 * stand rather than as the hits before left them; `Dealt` when `Add` was given none.
	 */
	public readonly Whole: number[]
	/** The ability each hit is dealt through (`From`); `undefined` for a hit nobody named. */
	public readonly Abilities: Nullable<Ability>[]
	/** The kind of damage each hit deals (`From`); `DAMAGE_TYPE_NONE` for a hit nobody named. */
	public readonly Types: DAMAGE_TYPES[]
	/** Number of hits noted. */
	public get Count(): number
	/** No hits, and none named. */
	public Clear(): this
	/**
	 * Names the hits added from now on: dealt through `ability`, of the damage `type`.
	 * @example
	 * ticks.Hits = hits.From(ability, ticks.DamageType ?? ability.DamageType)
	 */
	public From(ability: Ability, type: DAMAGE_TYPES): this
	/**
	 * A hit at game time `time`: `raw` damage before what the unit takes of it, `dealt` after,
	 * `whole` after it broken first.
	 */
	public Add(time: number, raw: number, dealt: number, whole?: number): void
	/**
	 * A hit as `Add` notes one, dealt through `ability` of the damage `type` whatever `From`
	 * names: a blow added on another's hit (`Unit.AddedToBlowOf`), the hits after it named as
	 * before.
	 */
	public AddAs(ability: Ability, type: DAMAGE_TYPES, time: number, raw: number, dealt: number, whole?: number): void
	/** Puts the hits in the order they land. */
	public Sort(): void
}
