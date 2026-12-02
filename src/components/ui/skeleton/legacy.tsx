import type { ReactElement } from "react";
import styled from "styled-components";

import { skeletonFill } from "./skeleton-base";

const Fill = styled.div`
  ${skeletonFill}
  border-radius: 6px;
`;

const CardFrame = styled.div`
  padding: 1rem;
  border: 1px solid ${({ theme }) => theme.colors.border["border-subtle"]};
  border-radius: 6px;
  margin-bottom: 0.75rem;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
`;

const Title = styled(Fill)`
  height: 14px;
  width: 60%;
  flex-shrink: 0;
`;

const Badge = styled(Fill)`
  height: 18px;
  width: 50px;
  flex-shrink: 0;
  border-radius: 12px;
`;

const Subtext = styled(Fill)`
  height: 12px;
  width: 80%;
`;

interface SkeletonCardLoaderProps {
  showBadge?: boolean;
}

export const SkeletonCardLoader = ({
  showBadge = true,
}: SkeletonCardLoaderProps): ReactElement => (
  <CardFrame>
    <TitleRow>
      <Title />
      {showBadge ? <Badge /> : null}
    </TitleRow>
    <Subtext />
  </CardFrame>
);

interface SkeletonListProps {
  count?: number;
  showBadge?: boolean;
}

export const SkeletonList = ({
  count = 5,
  showBadge = true,
}: SkeletonListProps): ReactElement => (
  <>
    {Array.from({ length: count }, (_, index) => (
      <SkeletonCardLoader key={index} showBadge={showBadge} />
    ))}
  </>
);

const Avatar = styled(Fill)`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  flex-shrink: 0;
`;

const UserInfoFrame = styled.div<{ $bg: string; $border: string }>`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: ${(p) => p.$bg};
  border: 1px solid ${(p) => p.$border};
  border-radius: 8px;
  margin-bottom: 1.5rem;
`;

const UserDetails = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const UserName = styled(Fill)`
  height: 16px;
  width: 60%;
`;

const UserEmail = styled(Fill)`
  height: 14px;
  width: 80%;
`;

interface SkeletonUserInfoProps {
  $bg: string;
  $border: string;
}

export const SkeletonUserInfo = ({
  $bg,
  $border,
}: SkeletonUserInfoProps): ReactElement => (
  <UserInfoFrame $bg={$bg} $border={$border}>
    <Avatar />
    <UserDetails>
      <UserName />
      <UserEmail />
    </UserDetails>
  </UserInfoFrame>
);

const GeocoderItem = styled(Fill)`
  height: 40px;
  width: 100%;
  margin-bottom: 4px;
  border-radius: 8px;
`;

interface SkeletonGeocoderListProps {
  count?: number;
}

export const SkeletonGeocoderList = ({
  count = 3,
}: SkeletonGeocoderListProps): ReactElement => (
  <>
    {Array.from({ length: count }, (_, index) => (
      <GeocoderItem key={index} />
    ))}
  </>
);

const StatusBarItem = styled(Fill)`
  height: 20px;
  width: 60px;
  display: inline-block;
`;

export const SkeletonStatusBarItem = (): ReactElement => <StatusBarItem />;
