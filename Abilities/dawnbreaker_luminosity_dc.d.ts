// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's {@link dawnbreaker_luminosity}, with its own values: passive, but cast at
 * nothing and at once while its owner holds Solar Battery ({@link Battery}), for the relic's mana
 * and cooldown, empowering the attacks that follow.
 */
declare class dawnbreaker_luminosity_dc extends dawnbreaker_luminosity {
	/** The Solar Battery among its owner's relics; `undefined` without one. */
	public get Battery(): Nullable<item_dark_carnival_relic_solar_battery>
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Cast with Solar Battery only; without it, the passive alone. */
	public get CanBeUsable(): boolean
	/** With Solar Battery its cast serves the fight: the attacks after it are empowered and faster. */
	public get IsCombatBuff(): boolean
	public GetBaseManaCostForLevel(level: number): number
	public GetMaxCooldownForLevel(level: number): number
}
