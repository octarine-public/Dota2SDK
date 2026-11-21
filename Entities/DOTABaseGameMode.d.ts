// AUTO-GENERATED - do not edit.
/**
 * The match's game mode: what it sets for attributes, attack speed, the innate block of melee
 * heroes and the HUD. When one arrives, the SDK takes its attribute, attack speed and block values
 * into its own calculations (`GameData`).
 */
declare class DOTABaseGameMode extends Entity {
	/** Max health each point of strength gives. */
	public readonly StrengthHP: number
	/** Health regeneration a second each point of strength gives. */
	public readonly StrengthHPRegen: number
	/**
	 * Which HUD elements are shown: bit `n` stands for the `DOTAHUDVisibility` element `n`
	 * ({@link IsHUDVisible}). Every bit is set until the server sends the field.
	 */
	public readonly HUDVisibilityBits: bigint
	/**
	 * The highest attack speed the mode allows, read in hundreds: the SDK caps attack speed at 100
	 * times it (`GameData.AttackSpeedData.Max`), and never below 700.
	 */
	public readonly AttackSpeedMax: number
	/**
	 * The lowest attack speed the mode allows, read in hundreds: the SDK floors attack speed at 100
	 * times it (`GameData.AttackSpeedData.Min`), and never below 10.
	 */
	public readonly AttackSpeedMin: number
	/** Id of the hero the custom game forces on its players; -1 until the server sends one. */
	public readonly CustomGameForceHeroSelectionId: number
	/** Armor each point of agility gives. */
	public readonly AgilityArmor: number
	/** Magic resistance each point of intelligence gives, in percent. */
	public readonly IntelligenceMres: number
	/**
	 * Damage a melee hero's innate block takes off a physical attack, before what each level adds
	 * ({@link InnateMeleeDamageBlockPerLevelAmount}).
	 */
	public readonly InnateMeleeDamageBlockAmount: number
	/** Chance, in percent, that a melee hero's innate block takes its damage off an attack. */
	public readonly InnateMeleeDamageBlockPct: number
	/** Damage a melee hero's innate block gains with each level. */
	public readonly InnateMeleeDamageBlockPerLevelAmount: number
	/** Whether the HUD element `elem` is shown: its bit in {@link HUDVisibilityBits}. */
	public IsHUDVisible(elem: DOTAHUDVisibility): boolean
}
