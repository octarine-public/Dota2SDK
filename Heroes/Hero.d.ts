// AUTO-GENERATED - do not edit.
/**
 * A hero, its illusions and clones included (`IsRealHero` tells them apart): a `Unit` with
 * attributes, experience, a facet and a respawn time.
 */
declare class Hero extends Unit {
	public readonly Index: number
	/** The ability point count the game sends for the hero. */
	public readonly AbilityPoints: number
	/** The hero's experience points, as the game counts them. */
	public readonly CurrentXP: number
	/** Whether the game flags the hero as reincarnating. */
	public readonly IsReincarnating: boolean
	/** The recent damage the game counts for the hero. */
	public readonly RecentDamage: number
	/** When the hero spawned, as the game sends it. */
	public readonly SpawnedAt: number
	/** The hero's base agility; the SDK computes with `TotalAgility`. */
	public readonly Agility: number
	/** The hero's base intellect; the SDK computes with `TotalIntellect`. */
	public readonly Intellect: number
	/** The hero's base strength; the SDK computes with `TotalStrength`. */
	public readonly Strength: number
	/** The hero's agility with its bonuses: what its armor and attack speed are computed from. */
	public readonly TotalAgility: number
	/**
	 * The hero's intellect with its bonuses. `TotalIntellect` gives the same, but 0 while
	 * `HasIntellect` is false.
	 */
	public readonly BaseTotalIntellect: number
	/** The hero's strength with its bonuses: what strength-scaled values are computed from. */
	public readonly TotalStrength: number
	/**
	 * The hero's facet as its place in `UnitData.Facets` counted from 1; `HeroFacet` gives its
	 * name and is empty for 0.
	 */
	public readonly HeroFacetKey: number
	/** The respawn time penalty the game holds for the hero. */
	public readonly RespawnTimePenalty: number
	/** Game time in seconds at which the hero respawns; `MaxRespawnDuration` counts down to it. */
	public readonly RespawnTime: number
	/**
	 * Handles of the entities the game lists as the hero's facet abilities;
	 * `EntityManager.EntityByIndex` resolves one.
	 */
	public readonly FacetAbilities: number[]
	/**
	 * The start point of the hero's team that falls to its player's team slot; invalid until the
	 * SDK knows the team, its start points and the slot.
	 */
	public readonly StartPosition: Vector3
	/**
	 * Whether the hero's Focus Fire is on: from when a `modifier_windrunner_focusfire` it cast
	 * appears until that is removed or `FocusFireTarget` dies or is destroyed.
	 */
	public FocusFireActive: boolean
	/**
	 * `HeroFacetKey` under its old name.
	 * @deprecated Use `HeroFacetKey`.
	 */
	public get HeroFacetID(): number
	/**
	 * While `ReplicatingOtherHeroModel` gives the hero this one copies, that hero's base move
	 * speed; otherwise its own.
	 */
	public get BaseMoveSpeed(): number
	/**
	 * While `ReplicatingOtherHeroModel` gives the hero this one copies, that hero's base attack
	 * range; otherwise its own.
	 */
	public get BaseAttackRange(): number
	/**
	 * The target of the last Focus Fire order this client sent the hero while `FocusFireActive`
	 * was off, cleared when that Focus Fire ends or the target dies or is destroyed. `undefined`
	 * for a hero this client has sent no such order.
	 */
	public get FocusFireTarget(): Nullable<Unit>
	/**
	 * Whether the hero is none of a clone, an illusion or a strong illusion (`IsClone`,
	 * `IsIllusion`, `IsStrongIllusion`); false for a Tempest Double.
	 */
	public get IsRealHero(): boolean
	/** The hero's ID from its unit data (`UnitData.HeroID`), 2 for Axe; 0 when it has none. */
	public get HeroID(): number
	/**
	 * Whether the game names a hero whose model this one copies (`ReplicatingOtherHeroModel`). For
	 * a hero this replaces the illusion flag and the reflection check `Unit` reads.
	 */
	public get IsIllusion(): boolean
	/** Whether this is the local player's hero (`LocalPlayer.Hero`). */
	public get IsMyHero(): boolean
	/** Seconds until `RespawnTime`, 0 once it has passed. */
	public get MaxRespawnDuration(): number
	/**
	 * The name of the hero's facet, its key in the data's `Facets` block
	 * (`dragon_knight_fire_dragon`); empty when `HeroFacetKey` is 0 or past the facets listed.
	 */
	public get HeroFacet(): string
}
