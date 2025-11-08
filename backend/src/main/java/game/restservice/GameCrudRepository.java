
package game.restservice;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
interface GameCrudRepository extends CrudRepository<GameDTO, String> {

}