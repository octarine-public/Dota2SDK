// AUTO-GENERATED - do not edit.
/**
 * A hero Zombie Bite turned into a silenced melee zombie: `zombie_slow` percent slower and dealing
 * `zombie_damage_reduction` percent less damage.
 */
declare class modifier_undying_bite_zombie extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
	public get IsPurgeException(): boolean
}
