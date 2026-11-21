// AUTO-GENERATED - do not edit.
/**
 * A neutral creep camp: a neutral creep's `Unit.Spawner` is the camp it belongs to, and
 * {@link SpawnBox} is the camp's box from the game rules.
 */
declare class NeutralSpawner extends Entity {
	/**
	 * The camp's kind, `NeutralSpawnerType`: `Small`, `Medium`, `Large` or `Ancient`; `Small`
	 * until the server sends it.
	 */
	public Type: NeutralSpawnerType
	/**
	 * The first of `GameRules.NeutralSpawnBoxes` whose area holds the spawner's position on x and
	 * y; `undefined` until one does, looked for after every server update until then.
	 */
	public SpawnBox: Nullable<NeutralSpawnBox>
	/** The camp's name (`neutralcamp_good_1` and the like) from {@link SpawnBox}; "" without it. */
	public get Name(): string
	/** The side whose jungle the camp is in, from {@link SpawnBox}; `Team.Radiant` without it. */
	public get SpawnerTeam(): Team
}
