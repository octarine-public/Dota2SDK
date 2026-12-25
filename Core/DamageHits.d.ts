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
	/**
	 * How much more each hit deals for a point of health more on the unit as it lands than it has now,
	 * less for one that grows as its health falls; 0 for a hit its health does not set, and for the
	 * blow of a cast in a list not read `Apart`.
	 */
	public readonly PerHealth: number[]
	/** Whether each hit leaves the unit 1 health at least (`DamageTicks.Spares`, `DamageTicks.SetsHealth`). */
	public readonly Spares: boolean[]
	/** Seconds each hit holds the unit from its time on, its status resistance off them already (`DamageTicks.Stuns`); 0 for most. */
	public readonly Stuns: number[]
	/**
	 * Whether each hit is reckoned by itself: at the unit's health now, none ending the count by
	 * killing the unit, so the ones after a heal are told too. Ticks that take health off as it is
	 * (`DamageTicks.Removal`) are noted then as well, as `DAMAGE_TYPE_HP_REMOVAL`. Set by whoever
	 * reads into the list; `Clear` leaves it.
	 * @example
	 * const hits = new DamageHits()
	 * hits.Apart = true
	 * hero.DamageOverTimeHits(GameState.RawGameTime + 3, ATTACK_DAMAGE_STRENGTH.DAMAGE_MAX, hits)
	 */
	public Apart: boolean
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
	 * `whole` after it broken first, `perHealth` more for each point of health (`PerHealth`),
	 * stunning the unit for `stuns` seconds; one that `spares` leaves it 1 health at least.
	 */
	public Add(time: number, raw: number, dealt: number, whole?: number, perHealth?: number, stuns?: number, spares?: boolean): void
	/**
	 * A tick at game time `time` that takes `dealt` health off as it is, `perHealth` more for each
	 * point of health; one that `spares` leaves the unit 1 health at least.
	 */
	public AddRemoval(time: number, dealt: number, perHealth: number, spares: boolean): void
	/**
	 * A hit as `Add` notes one, dealt through `ability` of the damage `type` whatever `From`
	 * names: a blow added on another's hit (`Unit.AddedToBlowOf`), the hits after it named as
	 * before.
	 */
	public AddAs(ability: Ability, type: DAMAGE_TYPES, time: number, raw: number, dealt: number, whole?: number): void
	/** Adds every hit of `other` after its own, each under the name it was noted by there. */
	public Append(other: DamageHits): void
	/** Puts the hits in the order they land. */
	public Sort(): void
}
