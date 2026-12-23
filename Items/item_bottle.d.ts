// AUTO-GENERATED - do not edit.
declare class item_bottle extends Item implements IManaRestore<Unit>, IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public readonly ManaRestoreModifierName = "modifier_bottle_regeneration"
	public readonly HealthRestoreModifierName = "modifier_bottle_regeneration"
	/**
	 * The rune stored in the bottle, as the server sends it; `DOTA_RUNES.DOTA_RUNE_INVALID` when it
	 * holds none.
	 */
	public StoredRune: DOTA_RUNES
	/**
	 * Game time in seconds `StoredRune` last changed; until it first does, the game time the SDK
	 * created the item at.
	 */
	public LastRuneTypeChangeTime: number
	/**
	 * Whether a cast of it sets off a stored Illusion rune, splitting its caster as Manta Style
	 * does: `StoredRune` is `DOTA_RUNES.DOTA_RUNE_ILLUSION`. Read off the class, with no bottle
	 * at hand, it answers for a bottle that holds the rune.
	 *
	 * @example
	 * const splits = hero.GetItemByClass(item_bottle)?.SplitsCaster ?? false
	 */
	public get SplitsCaster(): boolean
	/**
	 * Seconds its caster stays out of the game as a stored Illusion rune splits it: the game's own
	 * constant, the duration the game gives `modifier_rune_illusion`.
	 */
	public get SplitDuration(): number
	/**
	 * The picture of a bottle that holds an Illusion rune: what `TexturePath` gives while it holds
	 * one. A constant of the class, read off it with no bottle at hand too.
	 */
	public get SplitTexturePath(): string
	/** As a stored Illusion rune splits its caster it is invulnerable: what lands on it then misses it. */
	public get AppliesUnitState(): bigint
	/** Split, its caster is out of the game too: what asks for that alone, Glimpse, misses it. */
	public get GuardUnitState(): bigint
	/** The invulnerability of the split is its caster's own. */
	public get StatesOnCaster(): boolean
	/** The split of a stored Illusion rune dodges the projectiles flying at its caster that can be dodged. */
	public get Disjoints(): boolean
	/** The split of a stored Illusion rune lays a basic dispel on its caster as it ends (`SplitDuration`). */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	public get IsInvisibility(): boolean
	/**
	 * Seconds since `StoredRune` last changed: how long the rune has been stored, or the bottle has
	 * held none.
	 */
	public get StoredRuneTime(): number
	/** Mana one charge gives over its whole duration (`MaxDuration`), the share of the drinker's pool aside (`GetManaRestore`). */
	public get TotalManaRestore(): number
	/** Health one charge gives over its whole duration (`MaxDuration`), the share of the drinker's pool aside (`GetHealthRestore`). */
	public get TotalHealthRestore(): number
	/**
	 * Whether damage takes the regeneration off the unit drinking: any above zero dealt by a unit
	 * a player controls or by Roshan, the drinker's own aside (`break_on_hero_damage`).
	 */
	public get BreaksOnDamage(): boolean
	public get TexturePath(): string
	/**
	 * Mana one charge gives over its whole duration before the share of the drinker's pool:
	 * `mana_restore`. `GetManaRestore` adds that share.
	 */
	public get ManaRestore(): number
	/**
	 * Health one charge gives over its whole duration before the share of the drinker's pool:
	 * `health_restore`. `GetHealthRestore` adds that share.
	 */
	public get HealthRestore(): number
	public get Cooldown(): number
	/**
	 * Seconds left before the stored rune expires: `rune_expire_time` from when the SDK saw a rune
	 * of its type leave the map, or else saw it go into the bottle (`LastRuneTypeChangeTime`). 0
	 * with no rune stored, and once that time is past.
	 */
	public get RuneExpireTime(): number
	public get IsCooldownReady(): boolean
	public get CanMoveInBackpack(): boolean
	/** Whether it can be cast now: a charge to drink or a stored rune to set off, and all a cast asks. */
	public CanBeCasted(bonusMana?: number): boolean
	/** Mana one charge gives `target` over its whole duration: the flat amount and the share of its pool. */
	public GetManaRestore(target: Unit): number
	/** Health one charge gives `target` over its whole duration: the flat amount and the share of its pool. */
	public GetHealthRestore(target: Unit): number
	public IsManaRestore(): this is IManaRestore<Unit>
	public IsHealthRestore(): this is IHealthRestore<Unit>
}
