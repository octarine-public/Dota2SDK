// AUTO-GENERATED - do not edit.
declare class item_armlet extends Item {
	/**
	 * Name of the buff on the bearer while Unholy Strength is on:
	 * `modifier_item_armlet_unholy_strength`.
	 */
	public static readonly ModifierName: string
	/**
	 * Seconds Unholy Strength takes to reach its full strength once it comes on: its
	 * `unholy_bonus_strength` comes in six equal steps by the modifier's `ElapsedTime`, the health
	 * with each - but while its bearer's healing is off (`UnholyHealsFrom`). The item's data does
	 * not say.
	 */
	public static readonly UnholyRamp = 0.6
	/** Seconds between the steps of Unholy Strength's ramp (`UnholyRamp`), not in the data. */
	public static readonly UnholyStep = 0.1
	/**
	 * The least health toggling it off leaves: the strength it takes away never kills. The item's
	 * data does not say.
	 */
	public static readonly HealthLeftOff = 1
	/**
	 * Name of the buff under which Unholy Strength's steps add health with the bearer's healing off
	 * (`UnholyHealsFrom`): False Promise's, which Unholy Strength asks for by name.
	 */
	public static readonly KeepsGainModifierName: string
	/**
	 * Name of the buff its toggle puts on the bearer, `ModifierName` for the armlet and its own
	 * for an item built on it.
	 */
	public get UnholyModifierName(): string
	/** Seconds the armlet waits after a toggle before the next: `toggle_cooldown`. */
	public get ToggleCooldown(): number
	/** Strength Unholy Strength adds at its full: `unholy_bonus_strength`. */
	public get UnholyStrength(): number
	/** Armor Unholy Strength adds once its strength is all in (`UnholyArmorOn`): `unholy_bonus_armor`. */
	public get UnholyArmor(): number
	/** Health a second Unholy Strength drains from its bearer while it is on. */
	public get UnholyDrain(): number
	public get TexturePath(): string
	/** Unholy Strength's strength and damage open a fight. */
	public get IsCombatBuff(): boolean
	/**
	 * Game time from which a step of Unholy Strength adds to `owner`'s health: while its healing is
	 * off (`Unit.HealingDisabledUntil`: Ice Blast's frostbite) a step raises its maximum alone, and
	 * the off takes the health of every step all the same (`HealthAfterOff`) - a cycle then only
	 * loses; under False Promise the game gives the health whatever turned the healing off.
	 * -Infinity while the steps add, `Infinity` under what has no end.
	 * @example
	 * const gains = GameState.RawGameTime >= armlet.UnholyHealsFrom(hero)
	 */
	public UnholyHealsFrom(owner: Unit): number
	/** Seconds Unholy Strength has been on `owner`; none while it is off. */
	public UnholyElapsed(owner: Unit): Nullable<number>
	/**
	 * Strength Unholy Strength adds `elapsed` seconds after it came on: a step every
	 * `UnholyStep` up to its full at `UnholyRamp`, each counted a tick after it is due, as the
	 * game lands one at times.
	 * @example
	 * armlet.UnholyStrengthAt(0.25) // 8.33: two steps of 25 / 6
	 */
	public UnholyStrengthAt(elapsed: number): number
	/**
	 * Whether Unholy Strength's armor is on `elapsed` seconds after it came on: all of it with the
	 * last step of its strength (`UnholyRamp`), none before; its damage is there from the start,
	 * and the off takes both at once.
	 * @example
	 * item_armlet.UnholyArmorOn(0.5) // false
	 */
	public static UnholyArmorOn(elapsed: number): boolean
	/**
	 * How many times heavier a physical blow lands on `owner` without Unholy Strength's armor than
	 * with it, by `owner`'s armor now: above 1 - a blow landing while the strength comes in, right
	 * after the armlet went off and on, is that much over one read with the armor on.
	 * @example
	 * const early = blow * armlet.UnholyArmorWorth(hero)
	 */
	public UnholyArmorWorth(owner: Unit): number
	/**
	 * Health Unholy Strength adds to its bearer's current health `elapsed` seconds after it came
	 * on: `HealthGainPerStrength` for its strength then, whole points or not - its maximum takes
	 * only whole points of the bearer's strength (`UnholyHealthAt`); its drain not taken off.
	 * @example
	 * const gained = armlet.UnholyGainAt(item_armlet.UnholyRamp + GameState.TickInterval) // 550
	 */
	public UnholyGainAt(elapsed: number): number
	/**
	 * Health Unholy Strength adds to `owner`'s maximum, and to its current health with it,
	 * `elapsed` seconds after it came on: the game's health for every whole point of strength
	 * over what `owner` has without it.
	 * @example
	 * const full = armlet.UnholyHealthAt(hero, item_armlet.UnholyRamp + GameState.TickInterval)
	 */
	public UnholyHealthAt(owner: Unit, elapsed: number): number
	/**
	 * Health `owner` keeps the moment it toggles the armlet off with `health`: what Unholy
	 * Strength added goes, never below `HealthLeftOff`; all of it while the armlet is off.
	 * @example
	 * const left = armlet.HealthAfterOff(hero, hero.HP) // 1 for 504 at its full
	 */
	public HealthAfterOff(owner: Unit, health: number): number
}
