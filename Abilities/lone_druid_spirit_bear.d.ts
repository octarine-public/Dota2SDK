// AUTO-GENERATED - do not edit.
declare class lone_druid_spirit_bear extends Ability {
	/**
	 * The living bear of its caster's - his player's: the game makes the player, not the hero, the
	 * bear's owner; none while it is dead or not summoned.
	 * @example
	 * const summons = bearAbility.Bear === undefined
	 */
	public get Bear(): Nullable<SpiritBear>
	/**
	 * How far from Lone Druid `bear` still attacks: `bear_attack_leash_range`, and Summon Lone
	 * Druid's `LeashBonus` while the bear holds Aghanim's Scepter.
	 */
	public AttackLeashOf(bear: Unit): number
}
