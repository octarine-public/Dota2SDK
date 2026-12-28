// AUTO-GENERATED - do not edit.
/**
 * Fire Shield (the Shard): Ogre Magi wraps an ally or himself in a shield for `duration` that
 * takes the next `attacks` attacks for less and burns the attacker for `damage`. A shield cast at a
 * unit of his side, not a nuke: the damage is the attacker's, not the target's. Not a buff that
 * opens the fight (`IsCombatBuff`): what it takes are the swings of a melee fight, so it waits for
 * his attack range.
 */
declare class ogre_magi_smash extends Ability implements IShield {
	public readonly ShieldModifierName = "modifier_ogre_magi_smash_buff"
	/** The fireball's at the attacker, not the damage of a cast. */
	public GetBaseDamageForLevel(level: number): number
	public IsShield(): this is IShield
	/**
	 * It takes `damage_absorb_pct` percent off each of the next `attacks` attacks of enemy heroes: a
	 * barrier with no end taking that share of physical damage (`BarrierShare`) of attacks alone
	 * (`BarrierOfAttacks`); how many attacks are left is not counted.
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierType(): DAMAGE_TYPES
	public get BarrierShare(): number
	/** A spell's damage comes through it. */
	public get BarrierOfAttacks(): boolean
}
