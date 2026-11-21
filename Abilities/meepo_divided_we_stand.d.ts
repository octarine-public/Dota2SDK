// AUTO-GENERATED - do not edit.
declare class meepo_divided_we_stand extends Ability {
	/**
	 * Which Meepo of the set this one is, as the server sends it: 0 for the original, and until it
	 * arrives; the SDK counts any other number as a clone (`npc_dota_hero_meepo.IsClone`).
	 */
	public WhichDividedWeStand: number
	/** The number the server sends as Divided We Stand's count; -1 until it arrives. */
	public NumDividedWeStand: number
	public get ProjectileAttachment(): string
	/** With Aghanim's Shard it is cast at an allied unit, which Meepo picks up to fling. */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Cast with the shard only; without it, the passive alone. */
	public get CanBeUsable(): boolean
	/**
	 * A creep of its side or a hero of the same player, another Meepo, to pick up for Fling
	 * (`meepo_fling_release`), neither carried nor flying (`modifier_meepo_fling_held`,
	 * `modifier_meepo_flung`); the game turns the others down.
	 */
	public CanTarget(unit: Unit): boolean
	/**
	 * The Divided We Stand the server names first in this Meepo's set; `NextDividedWeStand` leads
	 * on from it to the rest. `undefined` while it names none the SDK has an entity of.
	 */
	public get PrimeDividedWeStand(): Nullable<meepo_divided_we_stand>
	/**
	 * The Divided We Stand that comes after this one in the set, walking on from
	 * `PrimeDividedWeStand`; `undefined` after the last, and for one the SDK has no entity of.
	 */
	public get NextDividedWeStand(): Nullable<meepo_divided_we_stand>
}
