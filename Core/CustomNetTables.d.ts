// AUTO-GENERATED - do not edit.
/** Reads the game's custom net tables, the string tables named `CustomNetTable_<name>`. */
declare namespace CustomNetTables {
	/**
	 * Reads one entry of a Dota custom net table, decoded from its KV block.
	 * @example
	 * const data = CustomNetTables.GetValue("ability_ids", "1")
	 */
	function GetValue(tableName: string, key: string): Nullable<RecursiveMap>
}
