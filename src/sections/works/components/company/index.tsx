import { EmployerChapter } from "../..";
import { Column, Flex, Row } from "../../../../components/flex";
import { getIcon } from "../../../../icons";
import "./style.css";

export const Company = ({
  companyName,
  role,
  logo,
  description,
  projects,
  parentIndex,
  period,
}: EmployerChapter & { parentIndex: number }) => {
  return (
    <Column>
      <Row gap={24}>
        <Flex className="icon-wrapper" align="center" justify="center">
          {getIcon(logo, "40px")}
        </Flex>
        <Column>
          <span>{role}</span>
          <h3>{companyName}</h3>
        </Column>
      </Row>
    </Column>
  );
};
