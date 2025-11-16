
package game.repository;
import game.GameDTO;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GameCrudRepository extends CrudRepository<GameDTO, String> {

}