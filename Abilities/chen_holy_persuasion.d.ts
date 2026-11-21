// AUTO-GENERATED - do not edit.
/**
 * Holy Persuasion takes an enemy creep under Chen's control, or sends an allied hero home: never an
 * enemy hero, which the data's target types do not tell apart. Cast at Chen it brings his creeps to
 * him `teleport_delay` after the cast.
 */
declare class chen_holy_persuasion extends Ability {
	public CanTarget(unit: Unit): boolean
	public GetBaseActivationDelayForLevel(level: number): number
}
